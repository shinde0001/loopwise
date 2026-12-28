x = [1, 2, 3, 4]
y = [5, 8, 11, 14]
weight = 0
bias = 0

for i in range(len(x)):
    p = weight * x[i] + bias
    print(f"x = {x[i]}: p = {p}, y = {y[i]}, miss = {p - y[i]}")
