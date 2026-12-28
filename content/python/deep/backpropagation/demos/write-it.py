x, y = 2, 5
w1, b1, w2, b2 = 1.0, -1.0, 3.0, 0.0
rate = 0.001

for step in range(1, 21):
    z = w1 * x + b1
    h = max(0, z)
    p = w2 * h + b2
    d_p = 2 * (p - y)
    d_z = d_p * w2 if z > 0 else 0
    w1, b1 = w1 - rate * d_z * x, b1 - rate * d_z
    w2, b2 = w2 - rate * d_p * h, b2 - rate * d_p
    if step % 5 == 0:
        print(f"after {step:2d} steps: w1 {w1:.3f} w2 {w2:.3f} loss {(p - y) ** 2:.6f}")
