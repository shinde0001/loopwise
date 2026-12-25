import sqlite3

db = sqlite3.connect("desk.db")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.commit()
db.close()

db = sqlite3.connect("desks.db")
print(db.execute("SELECT * FROM trips").fetchall())
