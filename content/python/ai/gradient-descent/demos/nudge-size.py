x = [1, 2, 3, 4]
y = [3, 5, 7, 9]


def loss_of(weight, bias):
    total = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    return total / len(x)


for nudge in [1, 0.1, 0.01, 0.0001]:
    slope = (loss_of(nudge, 0) - loss_of(0, 0)) / nudge
    print(f"nudge {nudge}: slope {slope:.3f}")
