y = [0, 1, 0, 1]
p = [0, 1, 1, 1]
right = 0
for i in range(len(y)):
    if p[i] == y[i]:
        right += 1
print(right, "of", len(y))
