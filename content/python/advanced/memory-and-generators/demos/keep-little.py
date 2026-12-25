from collections import Counter, deque

with open("trips.txt", "w") as file:
    for n in range(50_000):
        file.write(f"{n % 12},{n % 90}\n")

per_station = Counter()
last_three = deque(maxlen=3)
with open("trips.txt") as file:
    for line in file:
        station, minutes = line.split(",")
        per_station[int(station)] += 1
        last_three.append(int(minutes))

print("stations:", len(per_station), "busiest:", per_station.most_common(1))
print("last three rides:", list(last_three))
