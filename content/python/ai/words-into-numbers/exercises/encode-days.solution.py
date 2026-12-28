WEATHERS = ["sunny", "cloudy", "rain"]
n = int(input())
days = []
for _ in range(n):
    days.append(input().strip())

totals = [0, 0, 0]
unknown = 0
for weather in days:
    if weather not in WEATHERS:
        unknown += 1
        continue
    row = [1 if weather == name else 0 for name in WEATHERS]
    print(row)
    for place in range(3):
        totals[place] += row[place]
print("Totals:", totals)
if unknown:
    print("Unknown weather:", unknown)
