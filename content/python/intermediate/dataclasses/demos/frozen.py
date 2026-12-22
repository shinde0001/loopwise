from dataclasses import dataclass


@dataclass(frozen=True)
class Place:
    row: int
    number: int


taken = {Place(1, 4): "Mira", Place(2, 1): "Jo"}
print(taken[Place(1, 4)])
