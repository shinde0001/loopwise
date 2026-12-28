train = [(13, 13, 0), (11, 8, 1), (9, 11, 1), (12, 9, 0), (30, 9, 0), (14, 12, 0)]
new = (10, 9)
k = 3

gaps = []
for months, rides, left in train:
    gap = ((months - new[0]) ** 2 + (rides - new[1]) ** 2) ** 0.5
    gaps.append((round(gap, 2), left))
print("gaps:", gaps)

gaps.sort()
print("sorted:", gaps)
nearest = gaps[:k]
print("nearest", k, ":", nearest)

votes = 0
for gap, left in nearest:
    votes = votes + left
print("votes for leaving:", votes, "of", k)
