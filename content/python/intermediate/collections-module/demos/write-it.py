from collections import Counter, defaultdict

trips = [("Mira", "Park", 42), ("Jo", "Zoo", 8), ("Mira", "Park", 15), ("Ben", "Zoo", 65)]

per_person = Counter([name for name, _, _ in trips])
print(per_person.most_common(1))

minutes = defaultdict(list)
for _, station, m in trips:
    minutes[station].append(m)

for station in sorted(minutes):
    print(station, max(minutes[station]))
