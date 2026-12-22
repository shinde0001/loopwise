trips = [[12, 9, 30], [20, 25, 18], [7, 8, 41]]

day_totals = []
for day in range(len(trips[0])):
    total = 0
    for row in trips:
        total += row[day]
    day_totals.append(total)
print(day_totals)
