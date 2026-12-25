import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    db.execute("INSERT INTO trips VALUES (?, ?, ?)", (int(bike), station, int(minutes)))

for station, minutes in db.execute("SELECT station, minutes FROM trips ORDER BY station"):
    print(f"{station}: {minutes}")
