x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
bias = float(input())
best_weight = 0
best_loss = None
for k in range(17):
    weight = k * 0.25
    total = 0
    for i in range(4):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    loss = total / 4
    if best_loss is None or loss < best_loss:
        best_loss = loss
        best_weight = weight
print(f"Weight {best_weight}, loss {best_loss:.2f}")
