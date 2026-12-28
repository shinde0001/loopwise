weights = [1, 2]
bias = -3.5
x = [2, 1]

z = bias
for i in range(len(x)):
    z += weights[i] * x[i]
print(z)
