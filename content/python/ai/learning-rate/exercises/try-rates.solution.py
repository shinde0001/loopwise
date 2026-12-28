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


best_rate = None
best_loss = None
for text in input().split():
    rate = float(text)
    loss = train(rate, 20)
    if loss > 41:
        print(f"{text}: diverged")
    else:
        print(f"{text}: {loss:.3f}")
        if best_loss is None or loss < best_loss:
            best_loss = loss
            best_rate = text
if best_rate is None:
    print("Best: none")
else:
    print(f"Best: {best_rate}")
