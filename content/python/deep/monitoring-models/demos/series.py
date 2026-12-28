import random

# A STAND-IN: the share of questions that the help box declined each day.
# On day 21 members start asking about e-bike batteries, and no page answers them.
rng = random.Random(0)
declined = []
for day in range(1, 31):
    base = 0.10 + (0.12 if day > 20 else 0)
    declined.append(round(base + rng.uniform(-0.04, 0.04), 2))

for week in range(0, 30, 10):
    chunk = declined[week:week + 10]
    print(f"days {week + 1:2}-{week + 10:2}: lowest {min(chunk):.2f}, highest {max(chunk):.2f}, mean {sum(chunk) / len(chunk):.3f}")
print(declined)
