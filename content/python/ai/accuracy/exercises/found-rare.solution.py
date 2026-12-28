y = input().split()
p = input().split()

right = 0
found = 0
alarms = 0
for i in range(len(y)):
    if p[i] == y[i]:
        right += 1
    if p[i] == "1" and y[i] == "1":
        found += 1
    if p[i] == "1" and y[i] == "0":
        alarms += 1

print(f"Accuracy: {right / len(y):.2f}")
print(f"Found: {found} of {y.count('1')}")
print(f"False alarms: {alarms}")
