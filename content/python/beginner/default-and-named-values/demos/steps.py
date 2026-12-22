def trip_price(minutes, rate=15, unlock=100):
    price = unlock + minutes * rate
    return price


normal = trip_price(40)
member = trip_price(40, unlock=0)
print(normal - member)
