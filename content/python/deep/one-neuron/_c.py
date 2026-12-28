x = [2, 2]
weights = [1, 1]
bias = -5
z = bias
for i in range(len(x)):
    z += weights[i] * x[i]
print(z, z > 0)
