def running_total(values):
    total = 0
    for value in values:
        total += value
        yield total


for so_far in running_total([3, 5, 0, 4]):
    print("trips so far:", so_far)
