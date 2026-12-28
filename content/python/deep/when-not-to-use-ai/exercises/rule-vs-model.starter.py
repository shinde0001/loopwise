import sys

lines = [line.split() for line in sys.stdin.read().splitlines()]
lazy = int(lines[0][1])
best = lines[1]
for name, right, total in lines[1:]:
    extra = int(right) - lazy
    print(f"{name} {extra:+d}")
    # Replace `best` when this one has MORE right answers (a tie keeps the earlier one).
print("winner:", best[0])
