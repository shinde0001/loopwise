week = 0

for day in range(1, 3):
    today = 0
    for trip in range(1, 4):
        today += day * 10
    print(f"Day {day}: {today}")
    week += today

print(f"Week: {week}")
