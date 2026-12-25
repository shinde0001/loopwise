roads = {
    "Harbour": [("Park", 6), ("Museum", 15)],
    "Park": [("Harbour", 6), ("Museum", 5), ("Market", 20)],
    "Museum": [("Harbour", 15), ("Park", 5), ("Market", 7)],
    "Market": [("Park", 20), ("Museum", 7), ("Zoo", 4)],
    "Zoo": [("Market", 4)],
}

for station in roads:
    print(station, "->", roads[station])
