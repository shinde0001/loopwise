def trip_price(minutes, rate=15):
    return 100 + minutes * rate


print(trip_price(minutes=40, 25))
