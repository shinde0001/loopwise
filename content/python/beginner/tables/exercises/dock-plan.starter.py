rows = int(input())
columns = int(input())
plan = [["."] * columns] * rows

count = int(input())
for number in range(count):
    row = int(input())
    column = int(input())
    plan[row][column] = "#"

for row in plan:
    print(row)
