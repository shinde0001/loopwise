STATIONS = ["Harbour", "Station Square", "Hill Park"]
number = {"Harbour": 1, "Station Square": 2, "Hill Park": 3}


def one_hot(name):
    return [1 if name == station else 0 for station in STATIONS]


def apart(a, b):
    return sum(abs(x - y) for x, y in zip(a, b))


for first, second in [("Harbour", "Station Square"), ("Harbour", "Hill Park")]:
    by_number = abs(number[first] - number[second])
    by_one_hot = apart(one_hot(first), one_hot(second))
    print(f"{first} and {second}: numbers {by_number}, one-hot {by_one_hot}")
