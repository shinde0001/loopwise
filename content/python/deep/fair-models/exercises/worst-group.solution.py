import sys

lines = sys.stdin.read().splitlines()
allowed = int(lines[0])
rates = {}
for line in lines[1:]:
    name, right, total = line.split()
    rates[name] = 100 * int(right) // int(total)
worst = min(rates, key=rates.get)
best = max(rates, key=rates.get)
gap = rates[best] - rates[worst]
print(f"worst: {worst} {rates[worst]}%")
print(f"best: {best} {rates[best]}%")
print(f"gap: {gap} points")
print("ok" if gap <= allowed else "too big")
