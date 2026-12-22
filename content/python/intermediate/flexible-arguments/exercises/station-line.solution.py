def line(station, *counts, unit="bikes"):
    if not counts:
        return f"{station}: no data"
    return f"{station}: {sum(counts)} {unit}"


for _ in range(int(input())):
    station, *texts = input().split(";")
    counts = [int(text) for text in texts]
    if station.startswith("Shop"):
        print(line(station, *counts, unit="helmets"))
    else:
        print(line(station, *counts))
