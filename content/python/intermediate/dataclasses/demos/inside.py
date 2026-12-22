from dataclasses import dataclass, field


@dataclass
class Station:
    name: str
    places: int = 8
    bikes: list = field(default_factory=list)


harbour = Station("Harbour", 20)
park = Station("Park")
harbour.bikes.append(7)
print(park)
