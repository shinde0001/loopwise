def trip_price(minutes, rate, unlock):
    return unlock + minutes * rate


print(trip_price(minutes=40, rate=15, unlock=100))
print(trip_price(unlock=100, rate=15, minutes=40))
print(trip_price(40, unlock=100, rate=15))
