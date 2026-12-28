y = input().split()
chance = input().split()
border = int(input())

marked = 0
right = 0
for i in range(len(y)):
    if int(chance[i]) >= border:
        marked += 1
        if y[i] == "1":
            right += 1
leavers = y.count("1")

print(f"Marked: {marked}")
if marked == 0:
    print("Precision: none")
else:
    print(f"Precision: {right / marked:.2f}")
if leavers == 0:
    print("Recall: none")
else:
    print(f"Recall: {right / leavers:.2f}")
