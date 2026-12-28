strip = [int(word) for word in input().split()]

means = []
for i in range(1, len(strip) - 1):
    means.append(round(sum(strip[i - 1:i + 2]) / 3))
print(means)
