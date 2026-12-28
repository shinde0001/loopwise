import math

weights = [0.0, -0.111, 0.923]
bias = -0.614


def chance(row):
    score = bias
    for weight, value in zip(weights, row):
        score += weight * value
    return 1 / (1 + math.exp(-score))


member = [3, 2, 3]
print("columns in training order:", round(chance(member), 2))
print("complaints written first: ", round(chance([3, 3, 2]), 2))
