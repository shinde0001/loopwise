x, y = 2, 5
w1, b1 = 1, -1
w2, b2 = 3, 0

z = w1 * x + b1
h = max(0, z)
p = w2 * h + b2
loss = (p - y) ** 2
print("z", z, "h", h, "p", p, "loss", loss)
