def trip_price(minutes):
    if minutes <= 5:
        return 0
    return 100 + minutes * 15


first = int(input())
second = int(input())
first_price = trip_price(first)
second_price = trip_price(second)
print("First:", first_price)
print("Second:", second_price)
print("Total:", first_price + second_price)
