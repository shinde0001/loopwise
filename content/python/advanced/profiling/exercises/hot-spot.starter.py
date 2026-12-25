import cProfile
import pstats

STATIONS = [(1, "Park"), (2, "Harbour"), (3, "Museum"), (4, "Market")]


def read_trips():
    trips = []
    while True:
        line = input()
        if line == "end":
            return trips
        number, minutes = line.split()
        trips.append((int(number), int(minutes)))


def name_of(number):
    for code, name in STATIONS:
        if code == number:
            return name
    return "unknown"


def fee(minutes):
    return 100 + 10 * (minutes - 30)


def night_report():
    trips = read_trips()
    names = set()
    total = 0
    for number, minutes in trips:
        names.add(name_of(number))
        if minutes > 30:
            total += fee(minutes)
    print("stations:", len(names))
    print("fees:", total)


night_report()
