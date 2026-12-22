stops = ["Harbour", "Park", "Old Mill", "Market"]

first, *rest = stops
print(first, rest)

*before, last = stops
print(before, last)

first, *between, last = stops
print(first, between, last)
