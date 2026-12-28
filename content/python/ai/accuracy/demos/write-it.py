y = [0, 1, 0, 0, 1, 0, 0, 0]
p = [0, 1, 0, 1, 0, 0, 0, 0]

right = 0
for i in range(len(y)):
    if p[i] == y[i]:
        right += 1
print("model:", right / len(y))

stays = y.count(0)
print("lazy:", stays / len(y))
