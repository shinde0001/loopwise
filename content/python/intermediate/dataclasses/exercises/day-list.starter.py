from dataclasses import dataclass


@dataclass
class Trip:
    minutes: int
    name: str


trips = []
count = int(input())
for i in range(count):
    name, minutes = input().split(";")
    trips.append(Trip(minutes, name))

for trip in trips:
    print(trip)
