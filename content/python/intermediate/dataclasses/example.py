from dataclasses import dataclass, field


@dataclass
class Bike:
    number: int
    kind: str = "city"
    repairs: list = field(default_factory=list)

    def label(self):
        return f"{self.kind} bike {self.number}"


red = Bike(7)
blue = Bike(12, kind="cargo")
red.repairs.append("brake")
print(red)
print(blue.label(), blue.repairs)
print(red == Bike(7, "city", ["brake"]))
