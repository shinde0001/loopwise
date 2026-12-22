rows = int(input())
columns = int(input())
plan = []
for r in range(rows):
    plan.append(["."] * columns)

count = int(input())
for number in range(count):
    row = int(input())
    column = int(input())
    plan[row - 1][column - 1] = "#"

for row in plan:
    for sign in row:
        print(sign, end="")
    print()
