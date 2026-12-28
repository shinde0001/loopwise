sizes = [64, 16, 10]
total = 0
for i in range(1, len(sizes)):
    weights = sizes[i - 1] * sizes[i]
    biases = sizes[i]
    print(f"layer {i}: {weights} weights, {biases} biases")
    total += weights + biases
print("total", total)
