def minutes_of(trip):
    result = trip[1]
    return result


trips = [("Mira", 42), ("Jo", 8), ("Ben", 65)]
trips.sort(key=minutes_of)
first = trips[0]
print(first)
