x = [1.0, 3.0]
change = [0.0, 2.0]
added = []
for a, b in zip(x, change):
    added.append(a + b)
mean = sum(added) / 2
spread = (sum((n - mean) ** 2 for n in added) / 2) ** 0.5
result = []
for n in added:
    if spread == 0:
        result.append(0.0)
    else:
        result.append((n - mean) / spread)
print(result)
