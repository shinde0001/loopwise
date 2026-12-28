new = (10, 9)
member = (13, 13)

months_gap = member[0] - new[0]
rides_gap = member[1] - new[1]
print("gaps:", months_gap, "and", rides_gap)
print("sum of gaps:", abs(months_gap) + abs(rides_gap))
print("straight line:", (months_gap ** 2 + rides_gap ** 2) ** 0.5)
