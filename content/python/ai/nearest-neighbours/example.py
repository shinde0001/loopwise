def knn(train, new, k):
    gaps = []
    for _, months, rides, left in train:
        gap = ((months - new[0]) ** 2 + (rides - new[1]) ** 2) ** 0.5
        gaps.append((gap, left))
    gaps.sort(key=lambda pair: pair[0])
    votes = sum(left for _, left in gaps[:k])
    if votes * 2 > k:
        return 1
    return 0


train = [
    ("A", 13, 13, 0),
    ("B", 11, 8, 1),
    ("C", 9, 11, 1),
    ("D", 12, 9, 0),
    ("E", 30, 9, 0),
    ("F", 14, 12, 0),
]
new = (10, 9)

for k in [1, 3, 5]:
    print("k =", k, "answer", knn(train, new, k))
