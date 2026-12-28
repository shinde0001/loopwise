def nearest_label(train, new):
    best = None
    for _, months, rides, left in train:
        gap = abs(months - new[1]) + abs(rides - new[2])
        if best is None or gap < best[0]:
            best = (gap, left)
    return best[1]


train = [("M005", 10, 9, 1), ("M006", 31, 7, 0), ("M009", 43, 6, 1)]
test = [("M005", 10, 10, 1), ("M008", 36, 17, 0)]

for new in test:
    print(new[0], "answer", nearest_label(train, new), "true", new[3])

train_ids = {row[0] for row in train}
test_ids = {row[0] for row in test}
print("in both parts:", sorted(train_ids & test_ids))
