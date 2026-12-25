import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")

typed = "7 Park 25"
bike, station, minutes = typed.split()
db.execute("INSERT INTO trips VALUES (?, ?, ?)", (int(bike), station, int(minutes)))

wanted = "Park"
for row in db.execute("SELECT * FROM trips WHERE station = ?", (wanted,)):
    print(row)
