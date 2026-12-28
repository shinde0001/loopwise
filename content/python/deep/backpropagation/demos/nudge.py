def loss_of(w1, b1, w2, b2):
    h = max(0, w1 * 2 + b1)
    return (w2 * h + b2 - 5) ** 2


base = loss_of(1, -1, 3, 0)
n = 0.000001
print("w1", round((loss_of(1 + n, -1, 3, 0) - base) / n, 3))
print("b1", round((loss_of(1, -1 + n, 3, 0) - base) / n, 3))
print("w2", round((loss_of(1, -1, 3 + n, 0) - base) / n, 3))
print("b2", round((loss_of(1, -1, 3, n) - base) / n, 3))
