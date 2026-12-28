x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 0
bias = 0
rate = 1.0
first_inf = None
for step in range(1, 400):
    loss = 0
    weight_slope = 0
    bias_slope = 0
    for i in range(4):
        miss = weight * x[i] + bias - y[i]
        loss += miss * miss / 4
        weight_slope += 2 * miss * x[i] / 4
        bias_slope += 2 * miss / 4
    if loss == float("inf") and first_inf is None:
        first_inf = step
    if loss != loss:
        print("the loss became inf at step", first_inf)
        print("the loss became nan at step", step)
        print("weight:", weight, " loss == loss:", loss == loss)
        break
    weight -= rate * weight_slope
    bias -= rate * bias_slope
