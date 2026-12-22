def numbers():
    yield 2
    yield 5


def doubled(source):
    for n in source:
        yield n * 2


total = 0
for value in doubled(numbers()):
    total += value
print(total)
