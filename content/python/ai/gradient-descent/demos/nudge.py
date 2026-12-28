x = [1, 2, 3, 4]
y = [3, 5, 7, 9]


def loss_of(weight, bias):
    total = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    return total / len(x)


start = loss_of(0, 0)
nudge = 0.01
weight_slope = (loss_of(nudge, 0) - start) / nudge
bias_slope = (loss_of(0, nudge) - start) / nudge
print(f"loss at the start: {start:.2f}")
print(f"loss with weight {nudge}: {loss_of(nudge, 0):.2f}")
print(f"slope of the weight: {weight_slope:.1f}")
print(f"slope of the bias: {bias_slope:.1f}")
