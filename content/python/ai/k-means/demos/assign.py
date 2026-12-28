centres = [(5, 10), (30, 20)]
member = (12, 14)

for i in range(len(centres)):
    months_gap = member[0] - centres[i][0]
    rides_gap = member[1] - centres[i][1]
    print("centre", i, "squared gap", months_gap ** 2 + rides_gap ** 2)
