counts = [120, 130, -30, 110, 120]
print("Mean with the wrong value:", sum(counts) / len(counts))

good = [c for c in counts if c >= 0]
print("Mean without it:", sum(good) / len(good))
