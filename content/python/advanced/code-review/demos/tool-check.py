import ast

code = '''
def rent(token, station, text, log=[]):
    try:
        count = int(text)
    except:
        count = 1
    return eval(text)
'''

for node in ast.walk(ast.parse(code)):
    if isinstance(node, ast.FunctionDef):
        for default in node.args.defaults:
            if isinstance(default, (ast.List, ast.Dict)):
                print(f"line {default.lineno}: a list or dict as default value")
    if isinstance(node, ast.ExceptHandler) and node.type is None:
        print(f"line {node.lineno}: bare except catches everything")
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id == "eval":
        print(f"line {node.lineno}: eval runs any code")
