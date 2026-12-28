import sys

lines = sys.stdin.read().splitlines()
allowed = int(lines[0])
failed = 0
for line in lines[1:]:
    name, first, second = line.split()
    if first == second:
        print(name, "pass")
    else:
        print(name, "FAIL")
        failed += 1
print("release" if failed <= allowed else "stop")
