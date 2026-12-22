total = 0


def add_trip(price):
    global total
    total += price


add_trip(400)
add_trip(775)
print(total)
