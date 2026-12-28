x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
line = input().split()
weight = float(line[0])
bias = float(line[1])
rate = float(line[2])
weight_slope = 0
bias_slope = 0
for i in range(len(x)):
    miss = weight * x[i] + bias - y[i]
    weight_slope += 2 * miss * x[i] / len(x)
    bias_slope += 2 * miss / len(x)
weight = weight - rate * weight_slope
bias = bias - rate * bias_slope
loss = 0
for i in range(len(x)):
    miss = weight * x[i] + bias - y[i]
    loss += miss * miss / len(x)
print(f"Weight {weight:.3f}, bias {bias:.3f}, loss {loss:.3f}")
