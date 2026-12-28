x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 0
bias = 7
for i in range(4):
    print(f"x = {x[i]}: miss {weight * x[i] + bias - y[i]}")
