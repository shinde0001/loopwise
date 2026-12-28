y = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
p = [1, 1, 0, 1, 1, 0, 0, 0, 0, 0]

matrix = [[0, 0], [0, 0]]
for i in range(len(y)):
    matrix[y[i]][p[i]] += 1

print("truth 0:", matrix[0])
print("truth 1:", matrix[1])
right = matrix[0][0] + matrix[1][1]
print("accuracy:", right / len(y))
