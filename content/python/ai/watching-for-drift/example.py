def shift(train, now):
    mean = sum(train) / len(train)
    spread = (sum((v - mean) ** 2 for v in train) / len(train)) ** 0.5
    return (sum(now) / len(now) - mean) / spread


columns = {
    "rides": ([12, 16, 12, 16], [9, 11, 10, 10]),
    "complaints": ([0, 2, 0, 2], [1, 1, 1, 1]),
}

for name, (train, now) in columns.items():
    value = shift(train, now)
    word = "DRIFT" if abs(value) > 0.5 else "steady"
    print(name, round(value, 2), word)
