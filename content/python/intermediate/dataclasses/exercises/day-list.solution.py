from dataclasses import dataclass


@dataclass(order=True)
class Trip:
    minutes: int
    name: str

    def __post_init__(self):
        if self.minutes < 0:
            raise ValueError("minutes below 0")


trips = []
count = int(input())
for i in range(count):
    line = input()
    try:
        name, minutes = line.split(";")
        trip = Trip(int(minutes), name)
    except ValueError:
        print(f"skipped: {line}")
        continue
    if trip not in trips:
        trips.append(trip)

for trip in sorted(trips):
    print(f"{trip.minutes} {trip.name}")
