x = [1, 2, 3, 4]
y = [3, 5, 7, 9]

mean_x = sum(x) / len(x)
mean_y = sum(y) / len(y)
print("mean x:", mean_x, "mean y:", mean_y)

up = 0
down = 0
for i in range(len(x)):
    up += (x[i] - mean_x) * (y[i] - mean_y)
    down += (x[i] - mean_x) ** 2
weight = up / down
bias = mean_y - weight * mean_x
print("up:", up, "down:", down)
print("weight:", weight, "bias:", bias)
