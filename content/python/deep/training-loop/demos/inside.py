x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight, bias = 0.0, 0.0

slope_w, slope_b = 0.0, 0.0
for i in range(4):
    miss = weight * x[i] + bias - y[i]
    slope_w += 2 * miss * x[i] / 4
    slope_b += 2 * miss / 4
weight -= 0.05 * slope_w
bias -= 0.05 * slope_b
print(round(weight, 2), round(bias, 2))
