x = [1, 2, 3, 4]
y = [3, 5, 7, 9]


def loss_of(weight, bias):
    total = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    return total / len(x)


def take_step(weight, bias, rate):
    weight_slope = 0
    bias_slope = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        weight_slope += 2 * miss * x[i] / len(x)
        bias_slope += 2 * miss / len(x)
    return weight - rate * weight_slope, bias - rate * bias_slope


weight = 0
bias = 0
next_print = 1
print(f"step    0: weight {weight:.3f} bias {bias:.3f} loss {loss_of(weight, bias):.3f}")
for step in range(1, 1001):
    weight, bias = take_step(weight, bias, 0.05)
    if step == next_print:
        print(f"step {step:4d}: weight {weight:.3f} bias {bias:.3f} loss {loss_of(weight, bias):.3f}")
        next_print *= 10
