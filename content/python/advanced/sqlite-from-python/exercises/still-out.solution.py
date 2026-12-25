import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
typed = []
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    if minutes == "-":
        typed.append((int(bike), station, None))
    else:
        typed.append((int(bike), station, int(minutes)))
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", typed)

out = db.execute("SELECT bike FROM trips WHERE minutes IS NULL ORDER BY bike").fetchall()
finished = db.execute("SELECT bike FROM trips WHERE minutes IS NOT NULL").fetchall()
if out:
    print("still out:", ", ".join(str(row[0]) for row in out))
else:
    print("still out: none")
print("finished:", len(finished))
