WEATHERS = ["sunny", "cloudy", "rain"]
days = ["rain", "sunny", "rain", "cloudy"]

totals = [0, 0, 0]
for weather in days:
    row = [1 if weather == name else 0 for name in WEATHERS]
    print(f"{weather:7}", row)
    for place in range(3):
        totals[place] += row[place]
print("totals", totals)
