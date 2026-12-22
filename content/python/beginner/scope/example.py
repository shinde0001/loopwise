RATE = 15
UNLOCK = 100


def trip_price(minutes):
    """Return the price of one trip in cents."""
    price = UNLOCK + minutes * RATE
    return price


def add_trip(total, minutes):
    """Return the new total after one more trip."""
    total += trip_price(minutes)
    return total


total = 0
total = add_trip(total, 20)
total = add_trip(total, 45)
print("Total:", total, "cents")
