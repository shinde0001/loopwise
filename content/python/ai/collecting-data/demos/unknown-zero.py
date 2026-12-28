temperatures = [8, 0, 11, 0, 9]
print("With 0 for unknown:", sum(temperatures) / len(temperatures))

known = [t for t in temperatures if t != 0]
print("Only the known ones:", round(sum(known) / len(known), 2))

better = [8, None, 11, None, 9]
known = [t for t in better if t is not None]
print("With None for unknown:", round(sum(known) / len(known), 2), "from", len(known), "values")
