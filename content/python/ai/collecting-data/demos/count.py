weathers = ["rain", "sunny", "rain", "cloudy", "rain"]
counts = {}
for weather in weathers:
    if weather in counts:
        counts[weather] = counts[weather] + 1
    else:
        counts[weather] = 1
print(counts)
