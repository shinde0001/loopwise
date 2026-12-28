x = [float(part) for part in input().split()]
y = [float(part) for part in input().split()]

mean_x = sum(x) / len(x)
mean_y = sum(y) / len(y)

up = 0
down = 0
for i in range(len(x)):
    up += (x[i] - mean_x) * (y[i] - mean_y)
    down += (x[i] - mean_x) ** 2

weight = up / down
bias = mean_y - weight * mean_x
print(f"Weight {weight:.2f}, bias {bias:.2f}")
