def price(kind, minutes):
    if kind == "city":
        return minutes * 15
    elif kind == "electric":
        return 100 + minutes * 30
    elif kind == "scooter":
        return minutes * 20


def name(kind):
    if kind == "city":
        return "City bike"
    elif kind == "electric":
        return "Electric bike"


print(name("scooter"), price("scooter", 10))
