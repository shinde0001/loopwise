import math

for score in [-4, -2, -1, 0, 1, 2, 4]:
    p = 1 / (1 + math.exp(-score))
    print("score", score, "-> p", round(p, 2))
