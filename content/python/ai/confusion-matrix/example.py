kinds = ["fine", "worn", "loose"]
y = ["fine"] * 6 + ["worn"] * 4 + ["loose"] * 2
p = ["fine", "fine", "fine", "fine", "worn", "fine",
     "worn", "worn", "loose", "worn",
     "loose", "worn"]

table = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
for i in range(len(y)):
    row = kinds.index(y[i])
    column = kinds.index(p[i])
    table[row][column] += 1

print("truth / answer:", kinds)
for i in range(3):
    print(kinds[i].ljust(6), table[i])
