def trip_price(minutes):
    price = 100 + minutes * 15
    return price


first = trip_price(20)
second = trip_price(45)
print(first + second)
