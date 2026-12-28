x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 1.5
bias = 1

for i in range(len(x)):
    p = weight * x[i] + bias
    print(f"x = {x[i]}: the model says {p}, the right answer is {y[i]}")
