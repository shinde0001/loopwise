train = [(2, 0), (4, 0), (9, 1), (10, 1), (15, 1)]
new = 7

order = sorted(train, key=lambda pair: abs(pair[0] - new))
print("nearest first:", order)
for k in [1, 3, 5]:
    votes = sum(label for _, label in order[:k])
    print("k", k, "votes", votes, "answer", 1 if votes * 2 > k else 0)
