"""Runs inside gdb, inside the sandbox. Steps through a student's C/C++ program
and prints one JSON record per step, so partial traces survive a timeout."""
import json
import os
import re

import gdb

SOURCE = os.environ["SOURCE"]
MAX_STEPS = 500
MAX_ITEMS = 40
OUT = "/work/.stdout"
lines = open(SOURCE, errors="replace").read().split("\n")


def emit(rec):
    gdb.write("@LW " + json.dumps(rec) + "\n")
    gdb.flush()


out_pos = 0


def new_output():
    global out_pos
    try:
        with open(OUT, "rb") as f:
            f.seek(out_pos)
            data = f.read(65536)
            out_pos += len(data)
            return data.decode("utf-8", "replace")
    except OSError:
        return ""


def char_text(n):
    n &= 0xFF
    special = {0: "\\0", 10: "\\n", 9: "\\t", 13: "\\r", 39: "\\'", 92: "\\\\"}
    if n in special:
        return "'%s'" % special[n]
    return "'%s'" % chr(n) if 32 <= n < 127 else "'\\x%02x'" % n


def addr_of(v):
    try:
        return hex(int(v.address.cast(gdb.lookup_type("unsigned long")))) if v.address is not None else None
    except gdb.error:
        return None


def ser(v, depth=0):
    t = v.type.strip_typedefs()
    res = {"type": str(v.type), "text": "?"}
    a = addr_of(v)
    if a:
        res["addr"] = a
    try:
        if t.code in (gdb.TYPE_CODE_REF, gdb.TYPE_CODE_RVALUE_REF):
            target = v.referenced_value()
            res["target"] = addr_of(target)
            res["text"] = ser(target, depth + 1)["text"]
        elif t.code == gdb.TYPE_CODE_PTR:
            n = int(v.cast(gdb.lookup_type("unsigned long")))
            res["text"] = "NULL" if n == 0 else hex(n)
            if n:
                res["target"] = hex(n)
                base = t.target().strip_typedefs()
                if base.code == gdb.TYPE_CODE_INT and base.sizeof == 1:
                    try:
                        res["text"] = json.dumps(v.string(errors="replace", length=-1)[:60])
                    except (gdb.error, UnicodeError):
                        pass
        elif t.code == gdb.TYPE_CODE_ARRAY:
            lo, hi = t.range()
            el = t.target().strip_typedefs()
            if el.sizeof == 1 and el.code in (gdb.TYPE_CODE_INT, gdb.TYPE_CODE_CHAR):
                raw = bytes(int(v[i]) & 0xFF for i in range(lo, min(hi, lo + 80) + 1))
                res["text"] = json.dumps(raw.split(b"\0")[0].decode("utf-8", "replace"))
            else:
                res["text"] = "[%d items]" % (hi - lo + 1)
            if depth < 3:
                res["children"] = [{"name": str(i), "value": ser(v[i], depth + 1)}
                                   for i in range(lo, min(hi, lo + MAX_ITEMS - 1) + 1)]
        elif t.code in (gdb.TYPE_CODE_STRUCT, gdb.TYPE_CODE_UNION):
            vis = gdb.default_visualizer(v)
            name = str(v.type)
            if vis is not None:
                try:
                    library(v, vis, name, res, depth)
                except Exception:  # before its line has run, the memory of a new list or text is leftovers
                    res["text"] = "?"
                    res.pop("children", None)
            elif re.match(r"(const )?std::array<", name):
                inner = ser(v["_M_elems"], depth)
                res.update({k: inner[k] for k in ("text", "children") if k in inner}, type=short(name))
            elif t.name is None and any(f.name and f.name.startswith("__") for f in t.fields()) or "<lambda" in name or re.match(r"struct \{", name) and not t.fields():
                res["type"], res["text"] = "function", "a function"
            elif re.match(r"(const )?std::(basic_)?[io]?f?stream", name):
                res["text"] = "a stream"
            elif name.startswith("std::"):
                res["text"] = v.format_string(max_elements=20, pretty_structs=False)[:200]
            else:
                res["text"] = "{...}"
                if depth < 3:
                    res["children"] = members(v, t, depth)[:MAX_ITEMS]
        elif t.code == gdb.TYPE_CODE_INT and t.sizeof == 1:
            res["text"] = "%s (%d)" % (char_text(int(v)), int(v))
        elif t.code == gdb.TYPE_CODE_FLT:
            res["text"] = "%.6g" % float(v) if t.sizeof == 4 else "%.10g" % float(v)
        else:
            res["text"] = str(v)
    except (gdb.error, gdb.MemoryError, OverflowError, RuntimeError, ValueError):
        res["text"] = "?"
    return res


# The readers that come with gcc turn std::string, std::vector and std::map into
# what the student wrote, instead of the inner parts of the library.
try:
    import sys
    sys.path.insert(0, "/usr/share/gcc/python")
    from libstdcxx.v6.printers import register_libstdcxx_printers
    register_libstdcxx_printers(None)
except Exception:  # without them, C++ values are shown as raw text
    pass

SHORT = [("std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> >", "std::string")]


def short(name):
    for long, s in SHORT:
        name = name.replace(long, s)
    name = name.replace(" >", ">")
    for _ in range(4):  # from the inside out
        name = re.sub(r", std::(allocator|less|default_delete|hash|equal_to)<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>", "", name)
    return name


def owner(vis, kind, res, depth):
    """A smart pointer is shown together with the object that it owns."""
    p = next((x for _, x in vis.children()), None)
    if p is None or int(p.cast(gdb.lookup_type("unsigned long"))) == 0:
        res["text"] = "empty"
        return
    try:
        p = p.cast(p.dynamic_type)  # a pointer to Car may own a BigCar
    except gdb.error:
        pass
    of = ser(p.dereference(), depth + 1)
    if kind == "shared_ptr":  # several names can share one object
        res["same"] = hex(int(p.cast(gdb.lookup_type("unsigned long"))))
    if "children" in of:
        res["text"] = "owns a " + short(of["type"])
        res["children"] = of["children"]
    else:
        res["text"] = "owns " + of["text"]


def members(v, t, depth):
    """The members of an object, first those of its base classes."""
    out = []
    for f in t.fields():
        if f.is_base_class:
            out += members(v[f], f.type.strip_typedefs(), depth)
        elif f.name and hasattr(f, "bitpos") and not f.name.startswith("_vptr"):
            out.append({"name": f.name, "value": ser(v[f], depth + 1)})
    return out


def library(v, vis, name, res, depth):
    res["type"] = short(name)
    kind = re.match(r"(?:const )?std::(\w+)", name)
    kind = kind.group(1) if kind else ""
    if kind in ("unique_ptr", "shared_ptr"):
        return owner(vis, kind, res, depth)
    if kind == "optional":
        inner = [x for _, x in vis.children()]
        res["text"] = "empty"
        if inner:
            of = ser(inner[0], depth)
            res["text"] = of["text"]
            if "children" in of:
                res["children"] = of["children"]
        return
    if kind == "pair":
        res["text"] = "a pair"
        res["children"] = [{"name": n, "value": ser(v[n], depth + 1)} for n in ("first", "second")]
        return
    hint = vis.display_hint() if hasattr(vis, "display_hint") else None
    if hint == "string":
        words = vis.to_string()
        if not isinstance(words, (str, gdb.Value)):  # gdb calls this a lazy string
            n = min(words.length, 200) if words.length >= 0 else 200
            words = words.value()
            words = words.string(errors="replace", length=n) if n else ""
        elif isinstance(words, gdb.Value):
            words = words.string(errors="replace")
        res["text"] = json.dumps(str(words)[:200], ensure_ascii=False)
        return
    items = []
    if hasattr(vis, "children"):
        for i, (n, x) in enumerate(vis.children()):
            if i >= 2 * MAX_ITEMS:
                break
            items.append(x)
    if hint == "map":
        pairs = list(zip(items[0::2], items[1::2]))
        res["text"] = "{%d entries}" % len(pairs) if len(pairs) != 1 else "{1 entry}"
        if depth < 3:
            res["children"] = [{"name": ser(k, depth + 1)["text"] if isinstance(k, gdb.Value) else str(k), "value": ser(x, depth + 1) if isinstance(x, gdb.Value) else {"type": "", "text": str(x)}} for k, x in pairs[:MAX_ITEMS]]
    elif hint == "array" or items:
        n = len(items)
        res["text"] = "[%d item%s]" % (n, "" if n == 1 else "s")
        if depth < 3:
            res["children"] = [{"name": str(i), "value": ser(x, depth + 1) if isinstance(x, gdb.Value) else {"type": "", "text": str(x)}} for i, x in enumerate(items[:MAX_ITEMS])]
    else:
        res["text"] = str(vis.to_string())[:200]


# Which variables really hold a value yet? The memory of a new variable contains
# leftovers, and showing those as if the program stored them would mislead.
state = {}  # frame key -> {(name, decl line): {"set": bool, "first": text}}
prev = None  # (frame key, line) of the previous step
at_brace = {}  # frame key -> (line of a closing brace, variables shown there)
line_of = {}  # frame key -> line where this frame was seen last


def stores_to(line_no, name):
    if not 1 <= line_no <= len(lines):
        return False
    n = re.escape(name)
    return bool(re.search(r"(&\s*%s\b)|(\b%s\s*(\[[^\]]*\]\s*)*([-+*/%%&|^]|<<|>>)?=(?!=))|(\b%s\s*(\+\+|--))|((\+\+|--)\s*%s\b)|(>>\s*%s\b)|(\(\s*|,\s*)%s\s*[,)]" % (n, n, n, n, n, n), lines[line_no - 1]))


def frame_vars(frame, key, line, finished):
    """finished: the line of this frame that has just been carried out, or None."""
    known = state.setdefault(key, {})
    found, names, live = [], set(), set()
    try:
        block = frame.block()
    except RuntimeError:
        return found
    while block is not None:
        for s in block:
            if not (s.is_variable or s.is_argument) or s.name is None or s.name.startswith("__"):
                continue
            if s.symtab.filename != SOURCE:
                continue
            # A variable of an inner block hides an outer one with the same name. Both exist, so both
            # are shown, but a line can only mean the innermost one that is declared by then.
            meant = bool(finished) and s.line <= finished and s.name not in names
            if meant:
                names.add(s.name)
            try:
                v = s.value(frame)
            except (gdb.error, RuntimeError):
                continue
            value = ser(v)
            k = (s.name, s.line)
            live.add(k)
            is_static = s.addr_class == gdb.SYMBOL_LOC_STATIC
            sig = json.dumps(value)
            info = known.setdefault(k, {"set": s.is_argument or is_static, "first": sig})
            if not info["set"]:
                if sig != info["first"]:
                    info["set"] = True
                elif meant and stores_to(finished, s.name):
                    info["set"] = True
            item = {"name": s.name, "value": value, "order": (0 if s.is_argument else 1, s.line)}
            if not info["set"]:
                item["unset"] = True
                # Children of an unset array would only show garbage.
                value.pop("target", None)
            # A variable whose line has not been reached does not exist for the student yet.
            if info["set"] or s.line <= line:
                found.append(item)
        if block.function:
            break
        block = block.superblock
    for k in list(known):
        if k not in live:
            del known[k]
    found.sort(key=lambda i: i.pop("order"))
    return found


def in_source(frame):
    sal = frame.find_sal()
    return sal.symtab is not None and sal.symtab.filename == SOURCE and sal.line > 0


def global_vars(symtab):
    res = []
    for block in (symtab.global_block(), symtab.static_block()):
        for s in block:
            if s.is_variable and s.symtab.filename == SOURCE:
                try:
                    res.append({"name": s.name, "value": ser(s.value())})
                except (gdb.error, RuntimeError, TypeError):
                    pass
    return res[:MAX_ITEMS]


def snapshot():
    global prev
    frames, f = [], gdb.newest_frame()
    top, keys = None, []
    while f is not None and len(frames) < 30:
        if in_source(f):
            line = f.find_sal().line
            # The stack address just above a call is unique to that call.
            key = "%s@%s" % (f.name(), f.read_register("rbp"))
            keys.append(key)
            # A line with a call is not finished while the function runs, nor directly after the way back.
            finished = line_of.get(key) if top is None and prev and (prev[0] == key or line != line_of.get(key)) else None
            top = top or (key, line)
            line_of[key] = line
            # At a closing brace, C++ destroys the objects of the block, and their memory becomes
            # leftovers. Show the values as they were when the program came to the brace.
            if key in at_brace and at_brace[key][0] == line:
                seen = at_brace[key][1]
            else:
                at_brace.pop(key, None)
                seen = frame_vars(f, key, line, finished)
                if lines[line - 1].strip() == "}":
                    at_brace[key] = (line, seen)
            frames.append({"name": f.name(), "line": line, "vars": seen})
        if f.name() == "main":
            break
        f = f.older()
    for k in list(state):
        if k not in keys:
            del state[k]
            line_of.pop(k, None)
            at_brace.pop(k, None)
    prev = top
    g = global_vars(gdb.newest_frame().find_sal().symtab)
    frames.reverse()
    return {"line": top[1], "frames": frames, "globals": g}


ended = None


def on_exit(ev):
    global ended
    ended = {"kind": "exit", "message": str(getattr(ev, "exit_code", 0))}


def on_stop(ev):
    global ended
    if isinstance(ev, gdb.SignalEvent):
        why = {
            "SIGSEGV": "The program touched memory it does not own (segmentation fault).",
            "SIGFPE": "The program did an impossible calculation, such as dividing an integer by zero.",
            "SIGABRT": "The program stopped itself because something went badly wrong.",
        }.get(ev.stop_signal, "The program was stopped by " + ev.stop_signal + ".")
        ended = {"kind": "crash", "message": why}


gdb.events.exited.connect(on_exit)
gdb.events.stop.connect(on_stop)


def quiet(cmd):
    gdb.execute(cmd, to_string=True)


for c in ("set pagination off", "set confirm off", "set width 0", "set print frame-arguments none",
          "set startup-with-shell on", "set step-mode off", "set max-value-size 65536"):
    quiet(c)


def break_everywhere():
    """One breakpoint per statement. gdb's own `step` never returns when a loop
    jumps back to the line it is already on, and it can wander into libraries."""
    entries = [e for e in gdb.newest_frame().find_sal().symtab.linetable() if e.line > 0]
    by_function, headers = {}, set()
    for e in entries:
        block = gdb.block_for_pc(e.pc)
        while block is not None and block.function is None:
            block = block.superblock
        if block is not None:
            by_function.setdefault(block.start, (block.function, []))[1].append(e)
    for start, (function, es) in by_function.items():
        has_body_lines = any(e.line != function.line for e in es)
        if has_body_lines:
            headers.add(function.line)
        for pc in {e.pc for e in es if e.pc != start and not (has_body_lines and e.line == function.line)}:
            gdb.Breakpoint("*%#x" % pc, internal=True).silent = True
    return headers


try:
    quiet("tbreak main")
    quiet("run < /app/stdin > %s 2>&1" % OUT)
    headers = break_everywhere() if ended is None else set()
    count = 0
    last = None  # (frame, line, pc)
    shown, repeats = None, 0
    while ended is None:
        f = gdb.newest_frame()
        now = (f.read_register("rbp"), f.find_sal().line, f.pc())
        # A `for` line is several statements (start, change, test). Moving forward
        # inside one line is the same step; jumping back is a new one.
        same = last is not None and now[0] == last[0] and now[1] == last[1] and (
            # At a closing brace, C++ destroys the objects one by one. That stays one step.
            now[2] > last[2] or (0 < now[1] <= len(lines) and lines[now[1] - 1].strip() == "}"))
        last = now
        if in_source(f) and not same and now[1] not in headers:
            out, step = new_output(), snapshot()
            # A C++ range loop visits its line twice per round. If nothing the
            # student can see has changed, it is not a new step.
            if step == shown and not out:
                repeats += 1
            else:
                emit({"out": out})
                emit({"step": step})
                shown, repeats = step, 0
                count += 1
            if count >= MAX_STEPS or repeats >= MAX_STEPS:
                emit({"end": {"kind": "step_limit"}, "out": new_output()})
                break
        quiet("continue")
    if ended is not None:
        emit({"out": new_output()})
        if ended["kind"] == "crash":
            try:
                f = gdb.newest_frame()
                while f is not None and not in_source(f):
                    f = f.older()
                if f is not None:
                    ended["message"] = "Line %d: %s" % (f.find_sal().line, ended["message"])
            except gdb.error:
                pass
        emit({"end": ended})
except gdb.error as e:
    emit({"out": new_output(), "end": ended or {"kind": "crash", "message": str(e)}})
