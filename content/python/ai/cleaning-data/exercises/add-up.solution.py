n = int(input())
rows = []
for _ in range(n):
    rows.append(input())

seen = set()
copies = 0
impossible = 0
for row in rows:
    date, station, count = row.split(",")
    key = (date, station)
    if key in seen:
        copies += 1
    else:
        seen.add(key)
        if int(count) < 0 or int(count) > 500:
            impossible += 1

kept = n - copies - impossible
print(f"raw {n} = kept {kept} + copies {copies} + impossible {impossible}")
