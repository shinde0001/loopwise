x = [1, 2, 3, 4]
y = [3, 5, 7, 9]


def loss_of(weight, bias):
    total = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    return total / len(x)


for weight, bias in [(0, 0), (0, 6), (2, 0), (2, 1)]:
    print(f"weight {weight} bias {bias}: loss {loss_of(weight, bias):.2f}")
