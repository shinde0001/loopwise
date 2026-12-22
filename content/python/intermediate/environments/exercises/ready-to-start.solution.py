def as_numbers(version):
    return tuple([int(part) for part in version.split(".")])


def read_versions(sign):
    versions = {}
    for _ in range(int(input())):
        name, version = input().split(sign)
        versions[name] = version
    return versions


required = read_versions(">=")
installed = read_versions("==")

for name, wanted in required.items():
    if name not in installed:
        print(f"{name}: missing")
    elif as_numbers(installed[name]) >= as_numbers(wanted):
        print(f"{name}: ok")
    else:
        print(f"{name}: {installed[name]}, needs {wanted}")
