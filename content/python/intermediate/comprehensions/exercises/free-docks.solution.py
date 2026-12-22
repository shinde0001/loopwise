n = int(input())
rows = [input() for _ in range(n)]

free = [
    f"{r}.{p}"
    for r, row in enumerate(rows, start=1)
    for p, dock in enumerate(row, start=1)
    if dock == "0"
]

if free:
    print(" ".join(free))
else:
    print("Full.")
