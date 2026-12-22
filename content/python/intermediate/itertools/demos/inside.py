def running(values):
    total = 0
    for value in values:
        total += value
        yield total


for result in running([3, 0, 5]):
    print(result)
