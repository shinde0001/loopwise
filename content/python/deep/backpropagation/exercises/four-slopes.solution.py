x = float(input())
y = float(input())
w1, b1, w2, b2 = [float(t) for t in input().split()]

z = w1 * x + b1
h = max(0, z)
p = w2 * h + b2
d_p = 2 * (p - y)
d_z = d_p * w2 if z > 0 else 0
for slope in [d_z * x, d_z, d_p * h, d_p]:
    print(f"{slope + 0.0:.2f}")
