import sys

for line in sys.stdin.read().splitlines():
    name, right, total = line.split()
    print(f"{name}: {100 * int(right) // int(total)}%")
