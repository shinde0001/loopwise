x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 0
bias = 0
rate = 0.05

for step in range(1, 6):
    weight_slope = 0
    bias_slope = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        weight_slope += 2 * miss * x[i] / len(x)
        bias_slope += 2 * miss / len(x)
    weight -= rate * weight_slope
    bias -= rate * bias_slope
    print(f"step {step}: weight {weight:.3f}, bias {bias:.3f}")
