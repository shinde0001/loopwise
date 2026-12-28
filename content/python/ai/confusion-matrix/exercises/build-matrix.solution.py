y = input().split()
p = input().split()

matrix = [[0, 0], [0, 0]]
for i in range(len(y)):
    matrix[int(y[i])][int(p[i])] += 1

print(f"Stayed: {matrix[0][0]} {matrix[0][1]}")
print(f"Left: {matrix[1][0]} {matrix[1][1]}")
print(f"Right: {matrix[0][0] + matrix[1][1]} of {len(y)}")
