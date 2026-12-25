import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
wanted = "Park"
for row in db.execute("SELECT * FROM trips WHERE station = ?", (wanted)):
    print(row)
