today = 15


def trip_price(minutes, rate=today):
    return 100 + minutes * rate


today = 20
print(trip_price(10))
print(trip_price(10, today))
