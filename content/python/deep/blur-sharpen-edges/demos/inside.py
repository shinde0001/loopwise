strip = [60, 60, 250, 60, 180, 180, 180]

means = []
middles = []
changes = []
for i in range(1, len(strip) - 1):
    three = [strip[i - 1], strip[i], strip[i + 1]]
    means.append(round(sum(three) / 3))
    middles.append(sorted(three)[1])
    changes.append(strip[i + 1] - strip[i - 1])

print(means)
print(middles)
print(changes)
