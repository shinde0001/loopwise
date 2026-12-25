import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
typed = [(4, "Harbour", 12), (7, "Park", 25), (9, "Harbour", 31)]
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", typed)
print(db.execute("SELECT bike FROM trips ORDER BY bike").fetchall())
