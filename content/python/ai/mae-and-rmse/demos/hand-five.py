y = [200, 310, 150, 420, 260]
p = [210, 290, 160, 380, 270]

total_abs = 0
total_square = 0
for i in range(len(y)):
    miss = p[i] - y[i]
    total_abs += abs(miss)
    total_square += miss * miss
    print("house", i + 1, "miss", miss)

mae = total_abs / len(y)
mse = total_square / len(y)
print("MAE:", mae)
print("MSE:", mse)
print("RMSE:", round(mse ** 0.5, 2))
