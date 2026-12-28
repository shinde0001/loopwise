x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight_slope = -35
bias_slope = -12
for rate in [0.001, 0.05, 0.15]:
    weight = 0 - rate * weight_slope
    bias = 0 - rate * bias_slope
    loss = 0
    for i in range(4):
        miss = weight * x[i] + bias - y[i]
        loss += miss * miss / 4
    print(f"rate {rate}: weight {weight:.3f}, bias {bias:.3f}, loss {loss:.2f}")
