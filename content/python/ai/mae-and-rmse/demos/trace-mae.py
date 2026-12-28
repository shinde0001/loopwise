y = [100, 200, 300]
p = [110, 190, 310]
total = 0
for i in range(3):
    miss = p[i] - y[i]
    total += abs(miss)
mae = total / 3
print(mae)
