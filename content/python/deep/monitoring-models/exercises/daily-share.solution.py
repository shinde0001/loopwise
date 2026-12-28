import sys

kinds = sys.stdin.read().split()
for kind in ["answer", "declined", "error"]:
    count = kinds.count(kind)
    print(f"{kind} {100 * count // len(kinds)}%")
