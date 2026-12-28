x = 4
y = 9
weight = 0
bias = 0
miss = weight * x + bias - y
print(f"miss {miss}, squared {miss * miss}")
nudged = (weight + 0.01) * x + bias - y
print(f"after the nudge: miss {nudged:.2f}, squared {nudged * nudged:.2f}")
print(f"change per 1 of weight: {(nudged * nudged - miss * miss) / 0.01:.0f}")
print(f"2 * miss * x: {2 * miss * x}")
