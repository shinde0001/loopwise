import random

a = list(range(8))
b = list(range(8))
c = list(range(8))
random.Random(0).shuffle(a)
random.Random(0).shuffle(b)
random.Random(1).shuffle(c)
print("seed 0:", a)
print("seed 0 again:", b)
print("seed 1:", c)
print("same order with the same seed:", a == b)
