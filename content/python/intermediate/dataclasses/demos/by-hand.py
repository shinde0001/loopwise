class Repair:
    def __init__(self, bike, part, cents):
        self.bike = bike
        self.part = part
        self.cents = cents

    def __repr__(self):
        return f"Repair(bike={self.bike!r}, part={self.part!r}, cents={self.cents!r})"

    def __eq__(self, other):
        if not isinstance(other, Repair):
            return NotImplemented
        return (self.bike, self.cents) == (other.bike, other.cents)


print(Repair(7, "brake", 900))
print(Repair(7, "brake", 900) == Repair(7, "chain", 900))
