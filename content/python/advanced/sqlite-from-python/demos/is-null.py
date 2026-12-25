import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", [(4, "Harbour", 12), (7, "Park", None)])
print(db.execute("SELECT bike FROM trips WHERE minutes = NULL").fetchall())
print(db.execute("SELECT bike FROM trips WHERE minutes IS NULL").fetchall())
print(db.execute("SELECT bike FROM trips WHERE minutes IS NOT NULL").fetchall())
