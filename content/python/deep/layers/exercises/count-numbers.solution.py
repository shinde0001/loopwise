sizes = [int(t) for t in input().split()]

total = 0
for i in range(1, len(sizes)):
    total += sizes[i - 1] * sizes[i] + sizes[i]
print(total)
