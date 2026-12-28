def shift(train, now):
    mean = sum(train) / len(train)
    spread = (sum((v - mean) ** 2 for v in train) / len(train)) ** 0.5
    return (sum(now) / len(now) - mean) / spread


before = [12, 16, 12, 16]
print(round(shift(before, [9, 11, 10, 10]), 2))
print(round(shift(before, [13, 15, 14, 14]), 2))
