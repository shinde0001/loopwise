from collections import deque


def read_rows(path):
    with open(path) as file:
        for line in file:
            station, minutes = line.split(",")
            yield int(station), int(minutes)


with open("trips.txt", "w") as file:
    for n in range(1000):
        file.write(f"{n % 12},{n % 90}\n")

longest = 0
recent = deque(maxlen=5)
for station, minutes in read_rows("trips.txt"):
    longest = max(longest, minutes)
    recent.append(station)
print("longest ride:", longest)
print("last five stations:", list(recent))
