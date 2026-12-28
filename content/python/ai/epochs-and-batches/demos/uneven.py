days = list(range(1, 11))
for start in range(0, len(days), 4):
    batch = days[start:start + 4]
    print(f"batch of {len(batch)} days: {batch}")
