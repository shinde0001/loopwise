import math
import sys


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    length_a = math.sqrt(sum(x * x for x in a))
    length_b = math.sqrt(sum(y * y for y in b))
    return dot / (length_a * length_b)


lines = sys.stdin.read().splitlines()
question = [float(x) for x in lines[0].split()]
for line in lines[1:]:
    title, numbers = line.split(";")
    vector = [float(x) for x in numbers.split()]
    # Remember the page with the highest cosine similarity.
