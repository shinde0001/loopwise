x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
start = float(input())
best = None
for k in range(1, 21):
    rate = k / 100
    weight = 0
    bias = 0
    for step in range(100):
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
    if loss < start:
        best = rate
if best is None:
    print("No rate works")
else:
    print(f"Largest rate that works: {best:.2f}")
