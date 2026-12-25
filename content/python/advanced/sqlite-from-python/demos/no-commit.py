import sqlite3

db = sqlite3.connect("desk.db")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.commit()
db.execute("INSERT INTO trips VALUES (4, 'Harbour', 12)")
db.close()

db = sqlite3.connect("desk.db")
print(db.execute("SELECT * FROM trips").fetchall())
