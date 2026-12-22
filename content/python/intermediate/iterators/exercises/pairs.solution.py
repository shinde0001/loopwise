stations = iter(input().split())

for start in stations:
    end = next(stations, None)
    if end is None:
        print("still out from", start)
    else:
        print(start, "->", end)
