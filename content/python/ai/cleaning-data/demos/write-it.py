rows = [
    ("2025-01-03", "Harbour", 110),
    ("2025-01-03", "Hill Park", 64),
    ("2025-01-03", "Harbour", 110),
    ("2025-01-04", "Harbour", 118),
    ("2025-01-04", "Harbour", 181),
]

seen = {}
for date, station, count in rows:
    key = (date, station)
    if key not in seen:
        seen[key] = count
    elif seen[key] == count:
        print(key, "is a copy")
    else:
        print(key, "is a conflict:", seen[key], "and", count)
