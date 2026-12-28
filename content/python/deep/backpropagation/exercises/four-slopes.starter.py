x = float(input())
y = float(input())
w1, b1, w2, b2 = [float(t) for t in input().split()]

z = w1 * x + b1
h = max(0, z)
p = w2 * h + b2
# Backward: the slopes of w1, b1, w2, b2
print(p)
