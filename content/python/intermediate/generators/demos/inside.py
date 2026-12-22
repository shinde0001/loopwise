def docks():
    total = 4
    yield total
    total += 5
    yield total


free = docks()
a = next(free)
b = next(free)
print(a, b)
