y = [150, 210, 330, 90, 270, 180]
p = [160, 200, 300, 100, 280, 190]

total_abs = 0
total_square = 0
for i in range(len(y)):
    miss = p[i] - y[i]
    total_abs += abs(miss)
    total_square += miss ** 2

print("MAE:", round(total_abs / len(y), 2))
print("RMSE:", round((total_square / len(y)) ** 0.5, 2))
