n = int(input())
rows = []
for _ in range(n):
    rows.append(input())

seen = {}
kept = 0
for row in rows:
    date, station, count = row.split(",")
    key = date + "," + station
    if key not in seen:
        seen[key] = count
        kept += 1
    elif seen[key] == count:
        print("Copy: " + key)
    else:
        print("Conflict: " + key)
print(f"Kept: {kept}")
