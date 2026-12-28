x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 0
bias = 0
sum_miss = 0
sum_miss_x = 0
for i in range(4):
    miss = weight * x[i] + bias - y[i]
    sum_miss += miss
    sum_miss_x += miss * x[i]
    print(f"x {x[i]}: miss {miss}, miss * x {miss * x[i]}")
print(f"sums: {sum_miss} and {sum_miss_x}")
print(f"slope of the weight: {2 * sum_miss_x / 4}")
print(f"slope of the bias: {2 * sum_miss / 4}")
