import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
print("table made")
for row in db.execute("SELECT * FROM trip ORDER BY minutes"):
    print(row)
