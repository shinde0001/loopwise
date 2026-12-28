train = [10, 14, 10, 14]
test = [30, 34]


def ruler(values):
    mean = sum(values) / len(values)
    spread = (sum((v - mean) ** 2 for v in values) / len(values)) ** 0.5
    return mean, spread


for name, values in [("train only", train), ("all data", train + test)]:
    mean, spread = ruler(values)
    print(name, "- mean", round(mean, 2), "spread", round(spread, 2),
          "- value 30 becomes", round((30 - mean) / spread, 2))
