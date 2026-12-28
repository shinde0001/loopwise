import random

rng = random.Random(0)
declined = []
for day in range(1, 31):
    base = 0.10 + (0.12 if day > 20 else 0)
    declined.append(round(base + rng.uniform(-0.04, 0.04), 2))

limit = 0.15
above = [day for day, share in enumerate(declined, start=1) if share > limit]
print("days above", limit, ":", above)
print("how many:", len(above))
