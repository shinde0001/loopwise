values = [10, 10, 10, 50]
total = 0
for day, value in enumerate(values, start=1):
    total += value
    average = total / day
    print("day", day, "average so far", average)
