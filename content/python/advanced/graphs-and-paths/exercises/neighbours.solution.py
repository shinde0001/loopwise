from collections import defaultdict

roads = defaultdict(list)

n = int(input())
for _ in range(n):
    a, b, minutes = input().split()
    roads[a].append((int(minutes), b))
    roads[b].append((int(minutes), a))

wanted = input().strip()
if wanted not in roads:
    print("No such station")
else:
    parts = [f"{name} {minutes}" for minutes, name in sorted(roads[wanted])]
    print(f"{wanted}: {', '.join(parts)}")
