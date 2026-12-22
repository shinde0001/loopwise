def trip_price(minutes, rate=15, unlock=100):
    return unlock + minutes * rate


minutes = int(input())
print("Normal:", trip_price(minutes))
print("E-bike:", trip_price(minutes, rate=25))
print("Member:", trip_price(minutes, unlock=0))
