rate = float(input())
steps = int(input())

x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
w, b = 0.0, 0.0
for _ in range(steps):
    d_w, d_b = 0, 0
    for i in range(4):
        d_p = 2 * (w * x[i] + b - y[i]) / 4
        d_w += d_p * x[i]
        d_b += d_p
    w, b = w - rate * d_w, b - rate * d_b
loss = sum((w * x[i] + b - y[i]) ** 2 for i in range(4)) / 4
print(f"w {w:.2f} b {b:.2f}")
print(f"loss {loss:.2f}")
