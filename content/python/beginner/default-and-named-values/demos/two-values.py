def trip_price(minutes, rate=15):
    return 100 + minutes * rate


print(trip_price(25, minutes=40))
