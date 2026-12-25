import sqlite3

db = sqlite3.connect("desk.db")
db.execute("CREATE TABLE IF NOT EXISTS trips (bike INTEGER, station TEXT, minutes INTEGER)")
good = []
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    if bike.isdigit() and minutes.isdigit():
        good.append((int(bike), station, int(minutes)))
    else:
        print("skipped:", line)
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", good)
db.commit()
db.close()

db = sqlite3.connect("desk.db")
print("stored", len(db.execute("SELECT * FROM trips").fetchall()))
longest = db.execute("SELECT bike, minutes FROM trips ORDER BY minutes DESC, bike LIMIT 1").fetchone()
if longest is None:
    print("no trips")
else:
    print(f"longest: bike {longest[0]}, {longest[1]} minutes")
db.close()
