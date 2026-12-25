import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
typed = []
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    typed.append((int(bike), station, int(minutes)))
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", typed)
