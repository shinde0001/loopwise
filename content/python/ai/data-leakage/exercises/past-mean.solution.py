boxes = [int(n) for n in input().split()]

misses = []
for day in range(3, len(boxes)):
    forecast = sum(boxes[day - 3:day]) / 3
    misses.append(abs(forecast - boxes[day]))
    print(f"day {day + 1}: forecast {forecast:.1f}")

if misses:
    print(f"Average miss: {sum(misses) / len(misses):.2f}")
else:
    print("Too few days")
