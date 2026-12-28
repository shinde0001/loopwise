STATIONS = ["Harbour", "Station Square", "Hill Park"]
WEATHERS = ["sunny", "cloudy", "rain"]


def one_hot(value, categories):
    row = []
    for category in categories:
        row.append(1 if value == category else 0)
    return row


days = [("Harbour", "rain"), ("Hill Park", "sunny"), ("Station Square", "cloudy")]
for station, weather in days:
    x = one_hot(station, STATIONS) + one_hot(weather, WEATHERS)
    print(x, "<-", station, weather)
