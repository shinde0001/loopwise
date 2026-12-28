import sys

count = int(input())
points = []
for line in sys.stdin.read().split("\n"):
    if line.strip():
        label, months, rides = line.split()
        points.append((int(label), int(months), int(rides)))

for group in range(count):
    members = [p for p in points if p[0] == group]
    if not members:
        print("group", group, "empty")
        continue
    months = sum(p[1] for p in members) / len(members)
    rides = sum(p[2] for p in members) / len(members)
    print(f"group {group}: {months:.1f} {rides:.1f}")
