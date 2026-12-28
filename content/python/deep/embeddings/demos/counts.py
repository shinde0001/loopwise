import math


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    length_a = math.sqrt(sum(x * x for x in a))
    length_b = math.sqrt(sum(y * y for y in b))
    return dot / (length_a * length_b)


sentences = ["ride the bike", "ride the bike", "ride the bike", "lock the bike",
             "ride the bicycle", "ride the bicycle", "lock the bicycle",
             "pay the fee", "pay the fee", "pay the fee", "pay the fine", "pay the fine"]
verbs = ["ride", "lock", "pay"]
vectors = {}
for sentence in sentences:
    verb, the, thing = sentence.split()
    if thing not in vectors:
        vectors[thing] = [0, 0, 0]
    vectors[thing][verbs.index(verb)] += 1

for thing, numbers in vectors.items():
    print(f"{thing:8} {numbers}")
print("bike, bicycle:", round(cosine(vectors["bike"], vectors["bicycle"]), 2))
print("bike, fee:    ", round(cosine(vectors["bike"], vectors["fee"]), 2))
