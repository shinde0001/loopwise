from dataclasses import dataclass


@dataclass(frozen=True)
class Dock:
    station: str
    number: int


rentals = [("Park", 3), ("Zoo", 1), ("Park", 3), ("Park", 4), ("Zoo", 1)]

uses = {}
for station, number in rentals:
    dock = Dock(station, number)
    uses[dock] = uses.get(dock, 0) + 1

print(len(uses), "docks in use")
print(uses[Dock("Park", 3)])
print(Dock("Zoo", 1) in uses, Dock("Zoo", 2) in uses)
