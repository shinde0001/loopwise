totals = [31, 28, 40, 35, 52, 90, 88, 30, 27, 41]

last_days = totals.copy()
while len(last_days) > 7:
    last_days.pop(0)
print(last_days)
