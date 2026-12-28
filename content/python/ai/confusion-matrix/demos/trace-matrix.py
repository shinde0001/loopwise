y = [1, 0, 1]
p = [1, 1, 0]
matrix = [[0, 0], [0, 0]]
for i in range(3):
    matrix[y[i]][p[i]] += 1
print(matrix)
