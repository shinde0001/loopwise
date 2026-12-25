import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.execute("INSERT INTO trips VALUES (4, 'Harbour', 12)")
for row in db.execute("SELECT * FROM trips WHERE station = Harbour"):
    print(row)
