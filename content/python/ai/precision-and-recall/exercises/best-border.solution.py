y = input().split()
chance = [int(c) for c in input().split()]
leavers = y.count("1")

best = None
for border in range(90, 0, -10):
    marked = 0
    right = 0
    for i in range(len(y)):
        if chance[i] >= border:
            marked += 1
            if y[i] == "1":
                right += 1
    if leavers > 0 and right / leavers >= 0.8:
        best = (border, right / marked, right / leavers)
        break

if best is None:
    print("Border: none")
else:
    print(f"Border: {best[0]}")
    print(f"Precision: {best[1]:.2f}")
    print(f"Recall: {best[2]:.2f}")
