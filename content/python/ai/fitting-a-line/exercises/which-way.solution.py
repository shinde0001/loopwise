x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
line = input().split()
weight = float(line[0])
bias = float(line[1])
misses = []
for i in range(len(x)):
    misses.append(weight * x[i] + bias - y[i])
if misses == [0, 0, 0, 0]:
    print("All four days hit")
elif misses[0] == misses[1] == misses[2] == misses[3]:
    if misses[0] < 0:
        print("Turn the bias up")
    else:
        print("Turn the bias down")
elif misses[3] < misses[0]:
    print("Turn the weight up")
else:
    print("Turn the weight down")
