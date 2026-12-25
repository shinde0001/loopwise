class Dock:
    def __init__(self, station, number):
        self.station = station
        self.number = number

    def __eq__(self, other):
        return (self.station, self.number) == (other.station, other.number)


print(Dock("Park", 3) == Dock("Park", 3))
in_use = {Dock("Park", 3)}
