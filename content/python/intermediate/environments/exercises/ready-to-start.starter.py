def read_versions(sign):
    versions = {}
    for _ in range(int(input())):
        name, version = input().split(sign)
        versions[name] = version
    return versions


required = read_versions(">=")
installed = read_versions("==")

for name, wanted in required.items():
    if installed[name] >= wanted:
        print(f"{name}: ok")
    else:
        print(f"{name}: {installed[name]}, needs {wanted}")
