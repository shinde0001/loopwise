x = [1, 2, 3, 4]
y = [3, 5, 7, 9]

for rate in [0.1, 0.01, 0.001]:
    weight = 0
    bias = 0
    for step in range(20):
        weight_slope = 0
        bias_slope = 0
        for i in range(len(x)):
            miss = weight * x[i] + bias - y[i]
            weight_slope += 2 * miss * x[i] / len(x)
            bias_slope += 2 * miss / len(x)
        weight -= rate * weight_slope
        bias -= rate * bias_slope
    print(f"rate {rate}: weight {weight:.3f}, bias {bias:.3f}")
