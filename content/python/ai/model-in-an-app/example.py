import json
import math

saved = '{"weights": [0.0, -0.11, 0.92], "bias": -0.61, "threshold": 0.3}'
package = json.loads(saved)


def answer(text):
    parts = text.split()
    if len(parts) != 3:
        return "Please give three numbers: months, rides per month, complaints."
    values = [float(part) for part in parts]
    score = package["bias"]
    for weight, value in zip(package["weights"], values):
        score += weight * value
    chance = 1 / (1 + math.exp(-score))
    if chance >= package["threshold"]:
        return "chance " + str(round(chance * 100)) + " percent: call this member"
    return "chance " + str(round(chance * 100)) + " percent: no call needed"


for request in ["3 2 3", "40 25 0", "3 2"]:
    print(request, "->", answer(request))
