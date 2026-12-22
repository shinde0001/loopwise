stations = ["Harbour", "Market", "Old Town", "Park", "Pier"]
number = int(input())

if 1 <= number <= len(stations):
    print(stations[number - 1])
else:
    print("No such station")
