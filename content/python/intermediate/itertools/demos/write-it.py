from itertools import accumulate, pairwise

docks = [10, 7, 7, 2, 9]
for before, after in pairwise(docks):
    print(before, "->", after, after - before)
print(list(accumulate(docks, max)))
