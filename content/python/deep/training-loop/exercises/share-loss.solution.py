import math

shares = [float(t) for t in input().split()]
right = int(input())

print(f"{abs(math.log(shares[right])):.3f}")
