# MADE-UP trips, without names: (start station, hour, age band).
trips = [
    ("Station 1", 8, "20-29"), ("Station 1", 8, "30-39"), ("Station 1", 9, "20-29"),
    ("Station 2", 8, "20-29"), ("Station 2", 8, "20-29"), ("Station 2", 18, "60-69"),
    ("Station 3", 7, "30-39"), ("Station 3", 7, "30-39"), ("Station 3", 7, "50-59"),
    ("Station 3", 22, "20-29"),
]


def alone(keys):
    """How many trips are the only one with their key?"""
    counts = {}
    for key in keys:
        counts[key] = counts.get(key, 0) + 1
    return sum(1 for key in keys if counts[key] == 1)


print("known: station            ->", alone([t[0] for t in trips]), "of 10 trips are the only one")
print("known: station, hour      ->", alone([t[:2] for t in trips]), "of 10 trips are the only one")
print("known: station, hour, age ->", alone(trips), "of 10 trips are the only one")
