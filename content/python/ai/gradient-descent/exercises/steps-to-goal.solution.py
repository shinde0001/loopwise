x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
line = input().split()
rate = float(line[0])
goal = float(line[1])
weight = 0
bias = 0
steps = 0
reached = False
while steps <= 1000:
    loss = 0
    weight_slope = 0
    bias_slope = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        loss += miss * miss / len(x)
        weight_slope += 2 * miss * x[i] / len(x)
        bias_slope += 2 * miss / len(x)
    if loss < goal:
        reached = True
        break
    weight -= rate * weight_slope
    bias -= rate * bias_slope
    steps += 1
if reached:
    print(f"Steps: {steps}")
else:
    print("Not reached in 1000 steps")
