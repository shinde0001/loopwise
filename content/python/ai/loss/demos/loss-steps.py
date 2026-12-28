x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
weight = 0
bias = 0
total = 0
for i in range(4):
    miss = weight * x[i] + bias - y[i]
    total += miss * miss
    print(f"miss {miss}, squared {miss * miss}, sum {total}")
loss = total / 4
print(f"loss {loss:.2f}")
