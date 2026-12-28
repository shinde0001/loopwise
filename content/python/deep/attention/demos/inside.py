import math

lists = [[0, 0], [2, 0], [1, 1]]
query = lists[2]
scores = []
for key in lists:
    scores.append(query[0] * key[0] + query[1] * key[1])
powers = []
for score in scores:
    powers.append(math.exp(score))
new = [0.0, 0.0]
for power, value in zip(powers, lists):
    share = power / sum(powers)
    new[0] += share * value[0]
    new[1] += share * value[1]
print([round(n, 2) for n in new])
