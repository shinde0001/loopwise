from itertools import count, islice

numbers = count(100)
print(list(islice(numbers, 3)))
print(next(numbers))

for number, name in zip(count(1), ["Mira", "Jo"]):
    print(number, name)
