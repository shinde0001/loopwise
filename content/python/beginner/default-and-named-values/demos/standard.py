def trip_price(minutes, rate=15, unlock=100):
    return unlock + minutes * rate


print(trip_price(40))
print(trip_price(40, 25))
print(trip_price(40, 25, 0))
print(trip_price(40, unlock=0))
