import math

scores = [float(t) for t in input().split()]

top = max(scores)
e = [math.exp(s - top) for s in scores]
total = sum(e)
for v in e:
    print(f"{v / total:.3f}")
print("winner", scores.index(top))
