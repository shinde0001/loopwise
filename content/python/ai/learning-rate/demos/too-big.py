x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 0
bias = 0
rate = 0.15
for step in range(5):
    loss = 0
    weight_slope = 0
    bias_slope = 0
    for i in range(4):
        miss = weight * x[i] + bias - y[i]
        loss += miss * miss / 4
        weight_slope += 2 * miss * x[i] / 4
        bias_slope += 2 * miss / 4
    print(f"weight {weight:.2f}, slope {weight_slope:.2f}, loss {loss:.2f}")
    weight -= rate * weight_slope
    bias -= rate * bias_slope
