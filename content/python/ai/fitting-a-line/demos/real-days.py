x = [1, 2, 3, 4]
y = [3, 6, 7, 9]
for weight, bias in [(2, 1), (1.9, 1.5)]:
    misses = []
    for i in range(4):
        misses.append(round(weight * x[i] + bias - y[i], 1))
    print(f"weight {weight}, bias {bias}: misses {misses}")
