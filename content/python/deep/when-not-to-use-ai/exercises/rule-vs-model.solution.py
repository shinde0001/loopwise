import sys

lines = [line.split() for line in sys.stdin.read().splitlines()]
lazy = int(lines[0][1])
best = lines[1]
for name, right, total in lines[1:]:
    extra = int(right) - lazy
    print(f"{name} {extra:+d}")
    if int(right) > int(best[1]):
        best = [name, right, total]
print("winner:", best[0])
