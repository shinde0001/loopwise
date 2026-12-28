import math

weights = [0.0, -0.11, 0.92]
bias = -0.61
threshold = 0.3


def answer(text):
    parts = text.split()
    if len(parts) != 3:
        return "Please give 3 numbers: months, rides, complaints"
    try:
        values = [float(part) for part in parts]
    except ValueError:
        return "Please give numbers only."
    score = bias + sum(w * v for w, v in zip(weights, values))
    chance = 1 / (1 + math.exp(-score))
    percent = round(chance * 100)
    if chance >= threshold:
        return "chance " + str(percent) + " percent: call this member"
    return "chance " + str(percent) + " percent: no call needed"


count = int(input())
for _ in range(count):
    print(answer(input()))
