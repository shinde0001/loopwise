stations = [("Zoo", 18), ("Park", 42), ("Market", 18), ("Harbour", 36)]


def by_trips(station):
    return station[1]


print(sorted(stations, key=by_trips))
