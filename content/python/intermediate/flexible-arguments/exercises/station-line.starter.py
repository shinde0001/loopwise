def line(station, counts, unit):
    return f"{station}: {sum(counts)} {unit}"


for _ in range(int(input())):
    station, *texts = input().split(";")
    counts = [int(text) for text in texts]
    print(line(station, counts, "bikes"))
