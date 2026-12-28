x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 0
bias = 0
for i in range(4):
    p = weight * x[i] + bias
    miss = p - y[i]
    print(f"x = {x[i]}: p = {p}, y = {y[i]}, miss = {miss}")
