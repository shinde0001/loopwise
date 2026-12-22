from collections import Counter, defaultdict, deque

trips = [("Mira", "Park"), ("Jo", "Harbour"), ("Ben", "Park"), ("Ana", "Zoo"), ("Jo", "Park")]

starts = Counter([station for _, station in trips])
groups = defaultdict(list)
latest = deque(maxlen=2)

for name, station in trips:
    groups[station].append(name)
    latest.append(name)

busiest, number = starts.most_common(1)[0]
print(busiest, number)
print(dict(groups))
print("Latest:", list(latest))
