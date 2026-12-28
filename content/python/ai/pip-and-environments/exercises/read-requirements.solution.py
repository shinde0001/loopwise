n = int(input())
for _ in range(n):
    line = input().strip()
    if "==" in line:
        name, version = line.split("==")
        print(f"{name}: version {version}")
    else:
        print(f"{line}: any version")
