def add_trip(station, log=[]):
    log.append(station)
    return log


print(add_trip("Park"))
print(add_trip("Harbour"))
print(add_trip("Museum", []))
