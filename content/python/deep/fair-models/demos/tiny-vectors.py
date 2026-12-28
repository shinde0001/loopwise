# MADE-UP vectors with three numbers: (care work, machine work, gender axis).
# They show the idea. Real embeddings have hundreds of numbers, and nobody wrote them by hand.
words = {
    "he": [0.0, 0.0, 1.0],
    "she": [0.0, 0.0, -1.0],
    "nurse": [0.8, 0.1, -0.5],
    "mechanic": [0.1, 0.8, 0.5],
}


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (sum(x * x for x in a) ** 0.5 * sum(x * x for x in b) ** 0.5)


def without_axis(vector, share):
    """Takes `share` (0 to 1) of the gender number away."""
    return [vector[0], vector[1], vector[2] * (1 - share)]


for share in [0, 0.5, 1]:
    print("gender axis removed:", int(share * 100), "%")
    for job in ["nurse", "mechanic"]:
        v = without_axis(words[job], share)
        print(f"  {job:9} he {cosine(v, words['he']):+.2f}  she {cosine(v, words['she']):+.2f}")
