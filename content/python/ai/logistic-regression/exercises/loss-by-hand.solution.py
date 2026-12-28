import math

y, p = [float(part) for part in input().split()]
# the chance that the model gave to the right answer
right_p = p if y == 1 else 1 - p
loss = -math.log(right_p)
print(f"loss {loss:.2f}")
