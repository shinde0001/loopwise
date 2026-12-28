train = [12, 16, 12, 16]
now = [9, 11, 10, 10]

mean = sum(train) / len(train)
spread = (sum((v - mean) ** 2 for v in train) / len(train)) ** 0.5
now_mean = sum(now) / len(now)
shift = (now_mean - mean) / spread

print("training mean", mean, "spread", spread)
print("this month mean", now_mean)
print("shift", shift, "spreads")
