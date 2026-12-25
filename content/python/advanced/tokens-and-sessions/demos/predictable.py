import random

random.seed(2026)
first = random.getrandbits(64)
random.seed(2026)
second = random.getrandbits(64)
print("the same token again:", first == second)
