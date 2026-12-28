STATIONS = ["Harbour", "Station Square", "Hill Park"]
weights = [165.8, 193.3, 122.1]


def one_hot(name):
    return [1 if name == station else 0 for station in STATIONS]


for name in STATIONS:
    row = one_hot(name)
    p = sum(w * v for w, v in zip(weights, row))
    print(f"{name:14} {row}  p = {p}")
