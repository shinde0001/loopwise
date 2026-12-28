line = input()
weathers = line.split()

if not weathers:
    print("No examples")
else:
    counts = {}
    for weather in weathers:
        counts[weather] = counts.get(weather, 0) + 1

    smallest = None
    for weather in sorted(counts):
        print(f"{weather}: {counts[weather]}")
        if smallest is None or counts[weather] < counts[smallest]:
            smallest = weather
    print(f"Smallest group: {smallest} ({counts[smallest]})")
