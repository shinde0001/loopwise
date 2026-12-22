rows = int(input())
columns = int(input())
table = []
for r in range(rows):
    row = []
    for c in range(columns):
        row.append(int(input()))
    table.append(row)

for number, row in enumerate(table, start=1):
    print(f"Station {number}: {sum(row)}")
