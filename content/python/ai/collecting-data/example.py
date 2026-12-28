STATIONS = ["Harbour", "Station Square", "Hill Park"]
WEATHERS = ["sunny", "cloudy", "rain"]

days = [
    ("Harbour", "sunny"), ("Harbour", "rain"), ("Harbour", "rain"),
    ("Harbour", "cloudy"), ("Station Square", "sunny"),
    ("Station Square", "cloudy"), ("Hill Park", "rain"),
    ("Hill Park", "rain"), ("Hill Park", "cloudy"),
]

counts = {}
for station in STATIONS:
    for weather in WEATHERS:
        counts[(station, weather)] = 0

for station, weather in days:
    counts[(station, weather)] += 1

for station in STATIONS:
    for weather in WEATHERS:
        n = counts[(station, weather)]
        note = "  <- nobody yet" if n == 0 else ""
        print(f"{station:14} {weather:6} {n}{note}")
