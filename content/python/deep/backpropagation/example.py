x, y = 2, 5
w1, b1, w2, b2 = 1.0, -1.0, 3.0, 0.0
rate = 0.01

for step in range(4):
    z = w1 * x + b1
    h = max(0, z)
    p = w2 * h + b2
    loss = (p - y) ** 2
    print(f"step {step}: p {p:.3f} loss {loss:.4f}")

    d_p = 2 * (p - y)
    d_w2, d_b2 = d_p * h, d_p
    d_z = d_p * w2 if z > 0 else 0
    d_w1, d_b1 = d_z * x, d_z

    w1, b1 = w1 - rate * d_w1, b1 - rate * d_b1
    w2, b2 = w2 - rate * d_w2, b2 - rate * d_b2
