x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
line = input().split()
weight = float(line[0])
bias = float(line[1])
parts = []
for i in range(len(x)):
    miss = weight * x[i] + bias - y[i]
    parts.append(f"{miss:+.1f}")
print(" ".join(parts))
