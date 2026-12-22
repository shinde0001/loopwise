def trip_price(minutes, rate, unlock):
    return unlock + minutes * rate


print(trip_price(40, 15, 100))
print(trip_price(40, 100, 15))
