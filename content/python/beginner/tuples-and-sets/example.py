trips = [("Harbour", "Park"), ("Park", "Mill"), ("Harbour", "Park")]
routes = {}
stations = set()

for trip in trips:
    routes[trip] = routes.get(trip, 0) + 1
    start, end = trip
    stations.add(start)
    stations.add(end)

for (start, end), number in routes.items():
    print(f"{start} to {end}: {number}")

print(len(stations), "stations:", ", ".join(sorted(stations)))
