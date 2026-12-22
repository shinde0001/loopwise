n = int(input())
groups = {}

for i in range(n):
    name, station = input().split(";")
    if station not in groups:
        groups[station] = []
    if name not in groups[station]:
        groups[station].append(name)

for station, names in groups.items():
    print(f"{station}: {', '.join(names)}")
