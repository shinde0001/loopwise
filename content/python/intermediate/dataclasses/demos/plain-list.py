from dataclasses import dataclass


@dataclass
class Station:
    name: str
    bikes: list = []


print(Station("Park"))
