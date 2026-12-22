def trip_price(minutes, rate, unlock):
    return unlock + minutes * rate


minutes = int(input())
print("Normal:", trip_price(minutes, 15, 100))
