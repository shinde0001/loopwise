kinds = ["fine", "worn", "loose"]
y = input().split()
p = input().split()

table = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
for i in range(len(y)):
    table[kinds.index(y[i])][kinds.index(p[i])] += 1

for i in range(3):
    print(f"{kinds[i]}: {table[i][0]} {table[i][1]} {table[i][2]}")
right = table[0][0] + table[1][1] + table[2][2]
print(f"Right: {right} of {len(y)}")
