x = [1, 2, 3, 4]
y = [3, 6, 7, 9]


def loss_of(weight, bias):
    total = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    return total / len(x)


print(f"Sam's line (2, 1): loss {loss_of(2, 1):.3f}")
print(f"Priyanka's line (1.9, 1.5): loss {loss_of(1.9, 1.5):.3f}")
