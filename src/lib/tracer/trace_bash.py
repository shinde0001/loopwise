"""Runs a student's shell script inside the sandbox and prints one JSON record
per command. Bash itself reports its lines and variables through a DEBUG trap."""
import json
import os
import re
import shutil
import subprocess

SOURCE = os.environ["SOURCE"]
HOME = os.environ["HOME"]
MAX_STEPS = 500
REC, OUT, PRE = "/tmp/.lw-rec", "/tmp/.lw-out", "/tmp/.lw-pre"
BUILT_IN = re.compile(r"^(_|__lw.*|BASH.*|FUNCNAME|PIPESTATUS|LINENO|RANDOM|SRANDOM|SECONDS|EPOCH\w+|OPT\w+|OLDPWD|PWD|COLUMNS|LINES|IFS|PS4|DIRSTACK|GROUPS|HIST\w+|COMP_\w+|REPLY|MAPFILE|SHELLOPTS)$")

PRELUDE = r"""
unset BASH_ENV
exec 7>&1 8>>/tmp/.lw-rec
__lw_n=0
set -T
trap '{ if (( ++__lw_n > %d )); then printf "\035X\n"; kill -9 $$; fi; printf "\035S %%s|%%s|%%s|" "$LINENO" "${BASH_LINENO[*]}" "${FUNCNAME[*]}"; read -r __lw_p < /proc/self/fdinfo/7; printf "%%s\n" "$__lw_p"; declare -p; printf "\035L\n"; local -p || :; printf "\035P\n"; (( $# )) && declare -a __lw_a=("$@") && declare -p __lw_a || :; } >&8 2>/dev/null' DEBUG
""" % MAX_STEPS


def emit(rec):
    print("@LW " + json.dumps(rec), flush=True)


ESCAPES = {"n": "\n", "t": "\t", "\\": "\\", "'": "'", '"': '"', "r": "\r", "a": "\a", "b": "\b", "e": "\x1b", "f": "\f", "v": "\v"}


def word(s, i):
    """Reads one quoted value that starts at i. Returns (text, place after it)."""
    out = ""
    if s.startswith("$'", i):
        i += 2
        while i < len(s) and s[i] != "'":
            if s[i] == "\\":
                m = re.compile(r"[0-7]{1,3}").match(s, i + 1)
                if m:
                    out, i = out + chr(int(m.group(), 8)), m.end()
                    continue
                out += ESCAPES.get(s[i + 1], s[i + 1])
                i += 2
                continue
            out += s[i]
            i += 1
        return out, i + 1
    if i < len(s) and s[i] == '"':
        i += 1
        while i < len(s) and s[i] != '"':
            if s[i] == "\\" and i + 1 < len(s):
                i += 1
            out += s[i]
            i += 1
        return out, i + 1
    while i < len(s) and s[i] not in " ])\n":
        out += s[i]
        i += 1
    return out, i


def declared(text):
    """What `declare -p` printed, as name -> value for the step view. None: no value yet."""
    found, i = {}, 0
    head = re.compile(r"declare -([-\w]+) ([A-Za-z_]\w*)(=)?", re.M)
    while True:
        m = head.match(text, i)
        if not m:
            i = text.find("\n", i) + 1
            if i <= 0:
                return found
            continue
        flags, name, value = m.groups()
        i = m.end()
        if not value:
            found[name] = None
        elif ("a" in flags or "A" in flags) and text.startswith("(", i):
            i, items = i + 1, []
            while i < len(text) and text[i] != ")":
                if text[i] == "[":
                    if text[i + 1:i + 2] in ('"', "$"):
                        key, i = word(text, i + 1)
                    else:
                        end = text.index("]=", i)
                        key, i = text[i + 1:end], end
                    v, i = word(text, i + 2)
                    items.append({"name": repr(key) if "A" in flags else key, "value": {"type": "text", "text": v[:200]}})
                else:
                    i += 1
            i += 1
            if "A" in flags:
                items.sort(key=lambda x: x["name"])
            found[name] = {"type": "table of names" if "A" in flags else "list", "text": "%d item%s" % (len(items), "" if len(items) == 1 else "s"), "children": items[:40]}
        else:
            v, i = word(text, i)
            found[name] = {"type": "number" if "i" in flags else "text", "text": v[:200]}
        i = text.find("\n", i) + 1
        if i <= 0:
            return found


def main():
    shutil.copytree("/world", HOME, dirs_exist_ok=True, copy_function=shutil.copyfile)
    open(PRE, "w").write(PRELUDE)
    known = set(re.findall(r"^declare -\S+ (\w+)", subprocess.run(["bash", "-c", "declare -p"], capture_output=True, text=True).stdout, re.M))
    out = open(OUT, "ab")
    p = subprocess.Popen(["bash", SOURCE], stdin=open("/app/stdin"), stdout=out, stderr=out, env={**os.environ, "BASH_ENV": PRE})
    late = False
    try:
        p.wait(10)
    except subprocess.TimeoutExpired:
        p.kill()
        late = True
    text = open(REC, encoding="utf-8", errors="replace").read() if os.path.exists(REC) else ""
    printed = open(OUT, "rb").read()[:65536]
    limit = "\035X\n" in text
    at, order, world, stack, before = 0, [], {}, [], None
    for rec in text.split("\035S ")[1:]:
        try:
            top, rest = rec.split("\n", 1)
            line, lines, funcs, pos = top.split("|")
            rest, args = rest.split("\035P\n", 1)
            everything, mine = rest.split("\035L\n", 1)
            pos = int(pos.split(":")[1])
        except ValueError:
            continue
        funcs = [f for f in funcs.split() if f not in ("main", "source")]
        lines = lines.split()
        mine = {k: v for k, v in declared(mine).items() if not BUILT_IN.match(k)}
        given = (declared(args.split("\035")[0]).get("__lw_a") or {}).get("children", []) if funcs else []
        mine = {**{"$%d" % (int(a["name"]) + 1): a["value"] for a in given}, **mine}
        stack = stack[:max(len(funcs) - 1, 0)] + ([mine] if funcs else [])
        hidden = set().union(*stack) if stack else set()
        seen = {k: v for k, v in declared(everything).items() if k not in known and not BUILT_IN.match(k)}
        world = {**{k: v for k, v in world.items() if k in hidden}, **{k: v for k, v in seen.items() if k not in hidden}}
        order += [k for k in world if k not in order]
        show = lambda d, names: [{"name": k, "value": d[k] or {"type": "text", "text": ""}, **({} if d[k] else {"unset": True})} for k in names]
        frames = [{"name": "main program", "line": int(lines[-2]) if funcs else int(line), "vars": show(world, [k for k in order if k in world])}]
        for depth in range(len(funcs)):
            f = funcs[len(funcs) - 1 - depth]
            inner = depth == len(funcs) - 1
            frames.append({"name": f, "line": int(line) if inner else int(lines[-(depth + 3)]), "vars": show(stack[depth], stack[depth]) if depth < len(stack) else []})
        step = {"line": int(line), "frames": frames, "globals": []}
        # Two commands on one line are one step, unless the first one did something.
        if before == step and pos == at:
            continue
        before = step
        emit({"out": printed[at:pos].decode("utf-8", "replace")})
        at = max(at, pos)
        emit({"step": step})
    emit({"out": printed[at:].decode("utf-8", "replace"), "end": {"kind": "step_limit" if limit else "timeout" if late else "exit"}})


main()
