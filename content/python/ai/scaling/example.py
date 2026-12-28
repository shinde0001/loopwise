def fit(values):
    mean = sum(values) / len(values)
    spread = (sum((v - mean) ** 2 for v in values) / len(values)) ** 0.5
    return mean, spread


def scale(value, mean, spread):
    return (value - mean) / spread


training = [10, 14, 10, 14, 12, 12]
mean, spread = fit(training)
print("mean", round(mean, 2), "spread", round(spread, 2))

for value in [10, 12, 14, 24]:
    print(value, "->", round(scale(value, mean, spread), 2))
