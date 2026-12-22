from collections import defaultdict

groups = defaultdict(list)
left_out = 0

n = int(input())
for _ in range(n):
    parts = [part.strip() for part in input().split(";")]
    if len(parts) != 2 or "" in parts:
        left_out = left_out + 1
        continue
    name, station = parts
    if name not in groups[station]:
        groups[station].append(name)

for station in sorted(groups):
    print(f"{station}: {', '.join(groups[station])}")
print(f"Left out: {left_out}")
