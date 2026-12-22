def bike_numbers(first, count):
    number = first
    while number < first + count:
        yield number
        number += 1


new_bikes = bike_numbers(100, 3)
print(next(new_bikes))
for number in new_bikes:
    print("then", number)
