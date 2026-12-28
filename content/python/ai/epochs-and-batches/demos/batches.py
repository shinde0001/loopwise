x = [1, 2, 3, 4]
y = [3, 5, 7, 9]


def loss_of(weight, bias):
    total = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    return total / len(x)


for size in [4, 2, 1]:
    weight = 0
    bias = 0
    steps = 0
    for start in range(0, len(x), size):
        weight_slope = 0
        bias_slope = 0
        for i in range(start, start + size):
            miss = weight * x[i] + bias - y[i]
            weight_slope += 2 * miss * x[i] / size
            bias_slope += 2 * miss / size
        weight -= 0.02 * weight_slope
        bias -= 0.02 * bias_slope
        steps += 1
    print(f"batch {size}: {steps} steps, weight {weight:.3f}, bias {bias:.3f}, loss {loss_of(weight, bias):.3f}")
