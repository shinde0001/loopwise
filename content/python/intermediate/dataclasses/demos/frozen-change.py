from dataclasses import dataclass


@dataclass(frozen=True)
class Place:
    row: int
    number: int


spot = Place(1, 4)
spot.number = 5
