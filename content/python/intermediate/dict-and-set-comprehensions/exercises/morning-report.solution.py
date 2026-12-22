n = int(input())
lines = [input() for _ in range(n)]

pairs = [line.split(";") for line in lines]
free = {station: int(number) for station, number in pairs if number.isdigit()}
low = {station: number for station, number in free.items() if number < 3}

print(f"{len(free)} stations")
if low:
    for station in sorted(low):
        print(f"{station}: {low[station]}")
else:
    print("Enough bikes everywhere.")
