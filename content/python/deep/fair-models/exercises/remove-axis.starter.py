import sys

words = sys.stdin.read().split()
vector = [float(w) for w in words[:3]]
share = int(words[3]) / 100
# Take `share` of the third number away: it becomes `third * (1 - share)`.
length = sum(x * x for x in vector) ** 0.5
print("vector:", [round(x, 2) + 0.0 for x in vector])
he = vector[2] / length + 0.0  # adding 0.0 turns a -0.0 into 0.0
she = 0.0 - vector[2] / length
print(f"he {he:+.2f} she {she:+.2f}")
