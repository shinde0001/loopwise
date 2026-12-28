import math


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    length_a = math.sqrt(sum(x * x for x in a))
    length_b = math.sqrt(sum(y * y for y in b))
    return dot / (length_a * length_b)


question = [8, 1]
pages = {
    "Getting your money back": [9, 3],
    "A long page about every payment": [30, 20],
    "How to report a flat tyre": [1, 7],
}
for title, numbers in pages.items():
    dot = sum(x * y for x, y in zip(question, numbers))
    print(f"{title}: dot {dot}, cosine {cosine(question, numbers):.2f}")
