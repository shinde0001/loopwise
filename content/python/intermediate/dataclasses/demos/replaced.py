from dataclasses import dataclass, replace


@dataclass(frozen=True)
class Place:
    row: int
    number: int


spot = Place(1, 4)
moved = replace(spot, number=5)
print(spot, moved)
