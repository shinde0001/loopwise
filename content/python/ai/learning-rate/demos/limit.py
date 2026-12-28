x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
for rate in [0.10, 0.11, 0.12, 0.13]:
    weight = 0
    bias = 0
    losses = []
    for step in range(5):
        loss = 0
        weight_slope = 0
        bias_slope = 0
        for i in range(4):
            miss = weight * x[i] + bias - y[i]
            loss += miss * miss / 4
            weight_slope += 2 * miss * x[i] / 4
            bias_slope += 2 * miss / 4
        losses.append(round(loss, 2))
        weight -= rate * weight_slope
        bias -= rate * bias_slope
    print(f"rate {rate}: {losses}")
