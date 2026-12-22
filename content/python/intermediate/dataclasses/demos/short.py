from dataclasses import dataclass


@dataclass
class Repair:
    bike: int
    part: str
    cents: int


print(Repair(7, "brake", 900))
print(Repair(7, "brake", 900) == Repair(7, "chain", 900))
