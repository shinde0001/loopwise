import sqlite3

db = sqlite3.connect(":memory:")
for row in db.execute("SELECT name FROM sqlite_master ORDER BY name"):
    print(row)
print("tables at the start: none")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
for row in db.execute("SELECT name FROM sqlite_master ORDER BY name"):
    print(row)
