x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 1.5
bias = 1

misses = []
for i in range(len(x)):
    misses.append(weight * x[i] + bias - y[i])
squares = []
for miss in misses:
    squares.append(miss * miss)

print("misses :", misses)
print("squares:", squares)
print("loss   :", sum(squares) / len(squares))
