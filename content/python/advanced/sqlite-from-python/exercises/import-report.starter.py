import sqlite3

db = sqlite3.connect("desk.db")
db.execute("CREATE TABLE IF NOT EXISTS trips (bike INTEGER, station TEXT, minutes INTEGER)")
good = []
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    good.append((int(bike), station, int(minutes)))
db.close()

db = sqlite3.connect("desk.db")
print("stored", len(db.execute("SELECT * FROM trips").fetchall()))
db.close()
