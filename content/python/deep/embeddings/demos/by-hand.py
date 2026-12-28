import math


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    length_a = math.sqrt(sum(x * x for x in a))
    length_b = math.sqrt(sum(y * y for y in b))
    return dot / (length_a * length_b)


bike = [4, 3]
bicycle = [8, 6]
fee = [-3, 4]
print("bike, bicycle:", cosine(bike, bicycle))
print("bike, fee:    ", cosine(bike, fee))
