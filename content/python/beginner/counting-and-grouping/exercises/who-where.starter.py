n = int(input())
groups = {}

for i in range(n):
    name, station = input().split(";")
    # Put the name into the group of its station

for station, names in groups.items():
    print(station)
