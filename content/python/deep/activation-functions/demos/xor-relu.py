def relu(z):
    return max(0, z)


for a, b in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    h1 = relu(a + b)
    h2 = relu(a + b - 1)
    out = h1 - 2 * h2
    print(a, b, "h", h1, h2, "out", out)
