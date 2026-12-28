x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
line = input().split()
weight = float(line[0])
bias = float(line[1])
weight_slope = 0
bias_slope = 0
for i in range(len(x)):
    miss = weight * x[i] + bias - y[i]
    weight_slope += 2 * miss * x[i] / len(x)
    bias_slope += 2 * miss / len(x)
print(f"Weight slope {weight_slope:.2f}, bias slope {bias_slope:.2f}")
