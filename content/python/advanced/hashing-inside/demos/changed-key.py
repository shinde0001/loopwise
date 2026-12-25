class Dock:
    def __init__(self, station, number):
        self.station = station
        self.number = number

    def __eq__(self, other):
        return (self.station, self.number) == (other.station, other.number)

    def __hash__(self):
        return hash((self.station, self.number))


dock = Dock("Park", 3)
broken = {dock}
dock.number = 4

print(dock in broken)
print(Dock("Park", 3) in broken)
print(len(broken))
