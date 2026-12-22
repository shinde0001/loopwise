trips = [("Mira", 42), ("Jo", None), ("Ben", 7)]


def minutes_or_last(trip):
    minutes = trip[1]
    if minutes is None:
        return (1, 0)
    return (0, minutes)


print(sorted(trips, key=minutes_or_last))
