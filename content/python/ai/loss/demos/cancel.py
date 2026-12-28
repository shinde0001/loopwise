x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 0
bias = 6
plain = 0
squared = 0
for i in range(4):
    miss = weight * x[i] + bias - y[i]
    plain += miss
    squared += miss * miss
print("sum of the misses:", plain)
print("mean of the squares:", squared / 4)
