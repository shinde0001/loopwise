rows = [
    ("2025-01-03", "Harbour", 110),
    ("2025-01-03", "Hill Park", 64),
    ("2025-01-03", "Harbour", 110),
    ("2025-01-04", "Harbour", 118),
    ("2025-01-04", "Harbour", 181),
]

seen = {}
copies = 0
conflicts = 0
for date, station, count in rows:
    key = (date, station)
    if key not in seen:
        seen[key] = count
    elif seen[key] == count:
        copies += 1
    else:
        conflicts += 1
        print("Ask a person:", key, seen[key], "or", count)

print("rows", len(rows), "= kept", len(seen), "+ copies", copies, "+ conflicts", conflicts)
