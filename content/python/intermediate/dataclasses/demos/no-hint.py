from dataclasses import dataclass


@dataclass
class Bike:
    number: int
    kind = "city"


print(Bike(7))
blue = Bike(12)
blue.kind = "cargo"
print(blue == Bike(12))
