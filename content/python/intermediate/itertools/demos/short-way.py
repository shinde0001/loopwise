from itertools import accumulate, pairwise

minutes = [12, 45, 8, 60]
print(list(accumulate(minutes)))
print([b - a for a, b in pairwise(minutes)])
