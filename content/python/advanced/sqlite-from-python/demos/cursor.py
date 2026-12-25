import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.execute("INSERT INTO trips VALUES (4, 'Harbour', 12), (9, 'Harbour', 31), (7, 'Harbour', 19)")

cursor = db.execute("SELECT bike, minutes FROM trips ORDER BY minutes")
print(cursor.fetchone())
print(cursor.fetchall())
print(cursor.fetchall())
