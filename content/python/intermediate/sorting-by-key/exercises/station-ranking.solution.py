n = int(input())
pairs = [input().split(";") for _ in range(n)]

stations = [(name, int(trips)) for name, trips in pairs if trips.isdigit()]
ranking = sorted(stations, key=lambda s: (-s[1], s[0]))

for i, (name, trips) in enumerate(ranking, start=1):
    print(f"{i}. {name}: {trips}")
if not ranking:
    print("No data.")
