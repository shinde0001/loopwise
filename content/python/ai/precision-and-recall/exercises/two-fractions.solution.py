y = input().split()
p = input().split()

alarms = 0
right = 0
for i in range(len(y)):
    if p[i] == "1":
        alarms += 1
        if y[i] == "1":
            right += 1
leavers = y.count("1")

print(f"Alarms: {alarms}")
print(f"Right alarms: {right}")
print(f"Leavers: {leavers}")
print(f"Precision: {right / alarms:.2f}")
print(f"Recall: {right / leavers:.2f}")
