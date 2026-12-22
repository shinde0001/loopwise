week = [[31, 28], [90, 35], [12, 0]]

print([sum(day) for day in week])
print([count for day in week for count in day])

docks = [[0] * 3 for _ in range(2)]
docks[0][1] = 7
print(docks)
