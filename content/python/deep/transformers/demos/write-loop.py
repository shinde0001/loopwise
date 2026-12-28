import math
import random

NEXT = {
    "the": {"bike": 3, "lock": 2, "station": 1},
    "bike": {"is": 3, "needs": 1},
    "lock": {"is": 3, "needs": 1},
    "station": {"is": 3},
    "is": {"broken": 2, "new": 1, "full": 1},
    "needs": {"repair": 3},
    "broken": {".": 3},
    "new": {".": 3},
    "full": {".": 3},
    "repair": {".": 3},
}


def chances(word, temperature):
    powers = {w: math.exp(s / temperature) for w, s in NEXT[word].items()}
    return {w: p / sum(powers.values()) for w, p in powers.items()}


def write(temperature, seed):
    random.seed(seed)
    text = ["the"]
    while text[-1] != ".":
        found = chances(text[-1], temperature)
        pick = random.choices(list(found), weights=list(found.values()))[0]
        text.append(pick)
    return " ".join(text)


print("after 'the':", {w: round(c, 2) for w, c in chances("the", 1).items()})
for temperature in [0.2, 1, 5]:
    print(f"temperature {temperature}:", write(temperature, 1), "|", write(temperature, 2))
