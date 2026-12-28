p, y, w2, h, x = 3, 5, 3, 1, 2

d_p = 2 * (p - y)
d_w2 = d_p * h
d_h = d_p * w2
d_z = d_h * 1
d_w1 = d_z * x
print(d_p, d_w2, d_h, d_w1)
