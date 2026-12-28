weights = [[1, 1], [1, 1]]
biases = [-0.5, -1.5]
x = [1, 1]

hidden = []
for row, bias in zip(weights, biases):
    z = bias
    for i in range(len(x)):
        z += row[i] * x[i]
    hidden.append(1 if z > 0 else 0)
print(hidden)
