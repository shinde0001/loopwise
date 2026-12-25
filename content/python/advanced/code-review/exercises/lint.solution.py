import ast

lines = []
while True:
    line = input()
    if line == "END":
        break
    lines.append(line)
code = "\n".join(lines)

findings = []
try:
    tree = ast.parse(code)
except SyntaxError:
    tree = None
    print("cannot read the code")
if tree is not None:
    for node in ast.walk(tree):
        if isinstance(node, ast.FunctionDef):
            for default in node.args.defaults + node.args.kw_defaults:
                if isinstance(default, (ast.List, ast.Dict, ast.Set)):
                    findings.append((default.lineno, "mutable default value"))
        if isinstance(node, ast.ExceptHandler) and node.type is None:
            findings.append((node.lineno, "bare except"))
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id in ("eval", "exec"):
            findings.append((node.lineno, node.func.id + " runs any code"))
    for number, message in sorted(findings):
        print(f"line {number}: {message}")
    if not findings:
        print("no findings")
