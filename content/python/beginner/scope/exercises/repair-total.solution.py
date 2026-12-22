def add_trip(total, price):
    return total + price


total = 0
first = int(input())
second = int(input())
total = add_trip(total, first)
total = add_trip(total, second)
print("Total:", total)
