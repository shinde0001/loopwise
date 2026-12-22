def minutes_of(trip):
    result = trip[1]
    return result


trips = [("Mira", 42), ("Jo", 8), ("Ben", 65)]
ranking = sorted(trips, key=minutes_of)
first = ranking[0]
print(first)
