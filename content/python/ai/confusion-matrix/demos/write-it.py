y = [0, 1, 0, 1, 0, 0, 1, 0]
p = [0, 1, 1, 1, 0, 0, 0, 0]

matrix = [[0, 0], [0, 0]]
for i in range(len(y)):
    matrix[y[i]][p[i]] += 1

print("truth 0:", matrix[0])
print("truth 1:", matrix[1])
print("accuracy:", (matrix[0][0] + matrix[1][1]) / len(y))
