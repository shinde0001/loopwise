trips = ["Harbour;25", "Park;40", "Museum;8"]

rows = iter(trips)
first = next(rows)
print("first:", first)
for row in rows:
    print("rest:", row)
print(list(rows))
print(next(rows, "nothing left"))
