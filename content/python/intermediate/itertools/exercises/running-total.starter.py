rides = [int(text) for text in input().split()]

for day, number in enumerate(rides, start=1):
    print(f"day {day}: {number}")
