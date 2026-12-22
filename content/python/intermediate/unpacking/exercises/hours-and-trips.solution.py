n = int(input())
for _ in range(n):
    station, *counts = input().split(";")
    if counts:
        total = 0
        for count in counts:
            total = total + int(count)
        print(f"{station}: {total} trips in {len(counts)} hours")
    else:
        print(f"{station}: no data")
