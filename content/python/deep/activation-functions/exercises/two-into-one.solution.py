w1 = float(input())
b1 = float(input())
w2 = float(input())
b2 = float(input())

weight = w2 * w1
bias = w2 * b1 + b2
print(f"weight {weight:.2f}")
print(f"bias {bias:.2f}")
