for rate in [0.001, 0.01, 0.1]:
    w1, b1, w2, b2 = 1, -1, 3, 0
    z = w1 * 2 + b1
    d_p = 2 * (w2 * max(0, z) + b2 - 5)
    w1, b1 = w1 - rate * d_p * w2 * 2, b1 - rate * d_p * w2
    w2, b2 = w2 - rate * d_p * max(0, z), b2 - rate * d_p
    p = w2 * max(0, w1 * 2 + b1) + b2
    print(f"rate {rate}: loss after one step {(p - 5) ** 2:.4f}")
