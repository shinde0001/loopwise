def add_trip(total, price):
    total = total + price
    return total


total = 0
total = add_trip(total, 400)
total = add_trip(total, 775)
print(total)
