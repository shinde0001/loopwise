STATIONS = ["Harbour", "Station Square", "Hill Park"]
weights = [165.8, 193.3, 122.1]


def one_hot(name):
    return [1 if name == station else 0 for station in STATIONS]


row = one_hot("Lakeside")
print(row, "->", sum(w * v for w, v in zip(weights, row)))

if 1 not in row:
    print("Unknown station: ask a person")
