import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, km REAL, minutes INTEGER)")
db.execute("INSERT INTO trips VALUES (?, ?, ?, ?)", (4, "Harbour", 2.5, None))
row = db.execute("SELECT * FROM trips").fetchone()
print(row)
for value in row:
    print(type(value).__name__)
