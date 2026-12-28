x, y = 2, 5
w1, b1, w2, b2 = 1.0, -3.0, 3.0, 0.0

z = w1 * x + b1
h = max(0, z)
d_p = 2 * (w2 * h + b2 - y)
d_w1 = d_p * w2 * (1 if z > 0 else 0) * x
print("z", z, "slope of w1", abs(d_w1), "slope of b2", d_p)
