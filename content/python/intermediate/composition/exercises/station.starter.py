class Station(list):
    def __init__(self, docks):
        super().__init__()
        self.docks = docks


station = Station(int(input()))
count = int(input())
for i in range(count):
    word, number = input().split()
    if word == "dock":
        station.append(number)
    else:
        station.remove(number)
print(" ".join(station))
