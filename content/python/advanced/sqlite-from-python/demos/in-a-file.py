import sqlite3

db = sqlite3.connect("desk.db")
db.execute("CREATE TABLE IF NOT EXISTS trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.execute("INSERT INTO trips VALUES (4, 'Harbour', 12)")
db.commit()
db.close()
print("closed")

db = sqlite3.connect("desk.db")
for row in db.execute("SELECT * FROM trips ORDER BY bike"):
    print(row)
db.close()
