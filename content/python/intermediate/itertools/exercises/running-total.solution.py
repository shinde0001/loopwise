from itertools import accumulate

rides = [int(text) for text in input().split()]

for day, total in enumerate(accumulate(rides), start=1):
    print(f"day {day}: {total}")
