totals = [31, 28, 90, 35, 97, 88]

ranking = sorted(totals, reverse=True)
print("Best three:", ranking[:3])
print("Day by day:", totals)

best = ranking[0]
day = totals.index(best) + 1
print(f"The record is {best} trips, on day {day}")

wanted = 100
if wanted in totals:
    print(f"{wanted} trips on day {totals.index(wanted) + 1}")
else:
    print(f"No day with {wanted} trips yet")
