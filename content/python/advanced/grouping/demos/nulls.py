import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", [(4, "Harbour", 12), (7, "Park", None)])
print(db.execute("SELECT COUNT(*), COUNT(minutes), SUM(minutes), AVG(minutes) FROM trips").fetchone())
print(db.execute("SELECT COUNT(*), SUM(minutes) FROM trips WHERE station = 'Museum'").fetchone())
