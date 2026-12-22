"""Runs a student's Python program inside the sandbox and prints one JSON
record per executed line."""
import io
import json
import os
import sys
import types

SOURCE = os.environ["SOURCE"]
MAX_STEPS = 500
MAX_ITEMS = 40
real_out = sys.stdout
count = 0


class StepLimit(BaseException):
    pass


class Capture(io.TextIOBase):
    encoding = "utf-8"
    pending = ""

    def writable(self):
        return True

    def write(self, s):
        if len(self.pending) < 65536:
            self.pending += s
        return len(s)

    def take(self):
        s, self.pending = self.pending, ""
        return s


cap = Capture()


def emit(rec):
    real_out.write("@LW " + json.dumps(rec) + "\n")
    real_out.flush()


def ser(v, depth=0):
    # Names in Python are labels on values. Only for values that can change does it matter which one it is.
    res = {"type": type(v).__name__}
    if isinstance(v, (list, set, dict, bytearray)) or (type(v).__module__ == "__main__" and not isinstance(v, type)):
        res["same"] = hex(id(v))
    try:
        if isinstance(v, (list, tuple, set, frozenset, dict)):
            res["text"] = "%d item%s" % (len(v), "" if len(v) == 1 else "s")
            if depth < 3:
                if isinstance(v, dict):
                    pairs = [(repr(k)[:40], x) for k, x in list(v.items())[:MAX_ITEMS]]
                elif isinstance(v, (set, frozenset)):
                    pairs = [("", x) for x in list(v)[:MAX_ITEMS]]
                else:
                    pairs = [(str(i), x) for i, x in enumerate(v[:MAX_ITEMS])]
                res["children"] = [{"name": k, "value": ser(x, depth + 1)} for k, x in pairs]
        elif isinstance(v, types.FunctionType):
            res["text"] = "function " + v.__name__ + "()"
        elif isinstance(v, type):
            res["text"] = "class " + v.__name__
        elif type(v).__module__ == "__main__" and hasattr(v, "__dict__") and depth < 3:
            res["text"] = type(v).__name__ + " object"
            res["children"] = [{"name": k, "value": ser(x, depth + 1)} for k, x in list(vars(v).items())[:MAX_ITEMS]]
        else:
            res["text"] = repr(v)[:200]
    except Exception:
        res["text"] = "?"
    return res


def variables(d):
    return [{"name": k, "value": ser(v)} for k, v in list(d.items())
            if not k.startswith("__") and not isinstance(v, types.ModuleType)][:MAX_ITEMS]


def tracer(frame, event, arg):
    global count
    if frame.f_code.co_filename != SOURCE:
        return None
    # The hidden functions of comprehensions and lambdas would only confuse.
    if frame.f_code.co_name.startswith("<") and frame.f_code.co_name != "<module>":
        return None
    if event == "line":
        if count >= MAX_STEPS:
            raise StepLimit()
        count += 1
        frames, f = [], frame
        while f is not None and len(frames) < 30:
            if f.f_code.co_filename == SOURCE:
                name = f.f_code.co_name
                frames.append({"name": "main program" if name == "<module>" else name, "line": f.f_lineno,
                               "vars": variables(f.f_locals)})
            f = f.f_back
        frames.reverse()
        emit({"out": cap.take()})
        emit({"step": {"line": frame.f_lineno, "frames": frames, "globals": []}})
    return tracer


def main():
    end = {"kind": "exit", "message": "0"}
    sys.stdin = open("/app/stdin")
    sys.stdout = sys.stderr = cap
    try:
        code = compile(open(SOURCE).read(), SOURCE, "exec")
        space = {"__name__": "__main__", "__builtins__": __builtins__}
        sys.settrace(tracer)
        exec(code, space)
    except StepLimit:
        end = {"kind": "step_limit"}
    except SystemExit:
        pass
    except BaseException as e:
        sys.settrace(None)
        line = getattr(e, "lineno", None)
        tb = e.__traceback__
        while tb is not None:
            if tb.tb_frame.f_code.co_filename == SOURCE:
                line = tb.tb_lineno
            tb = tb.tb_next
        end = {"kind": "crash", "message": "Line %s: %s: %s" % (line, type(e).__name__, e)}
    finally:
        sys.settrace(None)
    emit({"out": cap.take(), "end": end})


main()
