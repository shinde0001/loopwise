import random

SIZE = 20
TRAIN = 60
VALIDATION = 20

order = list(range(SIZE))
random.Random(0).shuffle(order)

a = SIZE * TRAIN // 100
b = a + SIZE * VALIDATION // 100
print("train:", order[:a])
print("validation:", order[a:b])
print("test:", order[b:])
