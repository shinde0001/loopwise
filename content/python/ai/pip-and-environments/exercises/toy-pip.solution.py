n = int(input())
environments = {}
for _ in range(n):
    words = input().split()
    command = words[0]
    name = words[1]
    if command == "create":
        environments[name] = {}
    elif name not in environments:
        print(f"{name}: no such environment")
    elif command == "install":
        environments[name][words[2]] = words[3]
    elif command == "show":
        packages = environments[name]
        if not packages:
            print(f"{name}: nothing installed")
        else:
            parts = [f"{p} {packages[p]}" for p in sorted(packages)]
            print(f"{name}: " + ", ".join(parts))
