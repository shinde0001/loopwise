def relu(z):
    return max(0, z)


for x in [0, 1, 2, 3]:
    h = relu(2 * x - 3)
    p = 3 * h - 4
    print(f"x {x}: h {h} p {p}")
