y = [int(v) for v in input().split()]
p = [int(v) for v in input().split()]

total_abs = 0
total_square = 0
for i in range(len(y)):
    miss = p[i] - y[i]
    total_abs += abs(miss)
    total_square += miss * miss

print(f"MAE: {total_abs / len(y):.2f}")
print(f"RMSE: {(total_square / len(y)) ** 0.5:.2f}")
