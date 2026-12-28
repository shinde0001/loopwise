import math

print("answer is 1 (the member left)")
for p in [0.99, 0.9, 0.5, 0.1, 0.01]:
    loss = -math.log(p)
    print("p", p, "-> loss", round(loss, 2))
