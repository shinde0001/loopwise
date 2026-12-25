from dataclasses import dataclass


@dataclass(frozen=True)
class Spot:
    station: str
    dock: int


broken = {Spot("Park", 3), Spot("Zoo", 1)}

for station, dock in [("Park", 3), ("Park", 4), ("Zoo", 1)]:
    if Spot(station, dock) in broken:
        print(station, dock, "is broken")
    else:
        print(station, dock, "is fine")
