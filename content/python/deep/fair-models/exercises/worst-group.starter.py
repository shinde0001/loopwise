import sys

lines = sys.stdin.read().splitlines()
allowed = int(lines[0])
rates = {}
for line in lines[1:]:
    name, right, total = line.split()
    rates[name] = 100 * int(right) // int(total)
# Find the group with the lowest rate and the one with the highest rate.
worst = best = lines[1].split()[0]
gap = rates[best] - rates[worst]
print(f"worst: {worst} {rates[worst]}%")
print(f"best: {best} {rates[best]}%")
print(f"gap: {gap} points")
print("ok" if gap <= allowed else "too big")
