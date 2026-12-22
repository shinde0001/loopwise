from dataclasses import dataclass


@dataclass
class Repair:
    bike: int
    part: str
    cents: int = 500


bike = int(input())
part = input()
text = input()
if text == "":
    repair = Repair(bike, part)
else:
    repair = Repair(bike, part, int(text))
print(repair)
