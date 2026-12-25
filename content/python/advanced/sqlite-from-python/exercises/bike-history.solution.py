import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    db.execute("INSERT INTO trips VALUES (?, ?, ?)", (int(bike), station, int(minutes)))

wanted = int(input())
cursor = db.execute("SELECT station, minutes FROM trips WHERE bike = ? ORDER BY minutes", (wanted,))
rows = cursor.fetchall()
if not rows:
    print("no trips for bike", wanted)
for station, minutes in rows:
    print(station, minutes)
