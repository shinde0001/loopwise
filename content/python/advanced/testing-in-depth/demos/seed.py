import random

first = random.Random(2026)
second = random.Random(2026)
a = [first.randint(0, 2000) for _ in range(5)]
b = [second.randint(0, 2000) for _ in range(5)]
print("the same five rides:", a == b)
print("all between 0 and 2000:", all(0 <= m <= 2000 for m in a))
