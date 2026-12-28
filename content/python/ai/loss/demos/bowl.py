x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
bias = 1
for k in range(9):
    weight = 1 + k * 0.25
    total = 0
    for i in range(4):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    print(f"weight {weight:.2f}: loss {total / 4:.3f}")
