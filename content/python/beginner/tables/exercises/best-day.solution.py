rows = int(input())
columns = int(input())
table = []
for r in range(rows):
    row = []
    for c in range(columns):
        row.append(int(input()))
    table.append(row)

day_totals = []
for day in range(columns):
    total = 0
    for row in table:
        total += row[day]
    day_totals.append(total)

best = max(day_totals)
print(day_totals)
print(f"Best day: {day_totals.index(best) + 1}")
