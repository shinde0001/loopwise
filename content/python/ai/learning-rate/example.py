x = [1, 2, 3, 4]
y = [3, 5, 7, 9]


def train(rate, steps):
    weight = 0
    bias = 0
    for step in range(steps):
        weight_slope = 0
        bias_slope = 0
        for i in range(len(x)):
            miss = weight * x[i] + bias - y[i]
            weight_slope += 2 * miss * x[i] / len(x)
            bias_slope += 2 * miss / len(x)
        weight -= rate * weight_slope
        bias -= rate * bias_slope
    loss = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        loss += miss * miss / len(x)
    return loss


for rate in [0.001, 0.01, 0.05, 0.1, 0.11, 0.12, 0.15]:
    print(f"rate {rate}: loss after 20 steps {train(rate, 20):.3f}")
