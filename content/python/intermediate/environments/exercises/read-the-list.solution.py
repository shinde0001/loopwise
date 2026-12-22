count = int(input())
for _ in range(count):
    line = input().strip()
    if not line or line.startswith("#"):
        continue
    if "==" in line:
        name, version = line.split("==")
        print(name, version)
    else:
        print(line, "any version")
