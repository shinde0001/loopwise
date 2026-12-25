import sqlite3

db = sqlite3.connect("desk.db")
db.execute("CREATE TABLE IF NOT EXISTS trips (bike INTEGER, station TEXT, minutes INTEGER)")
typed = [(4, "Harbour", 12), (7, "Park", 25), (9, "Harbour", 31)]
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", typed)
db.commit()
db.close()

db = sqlite3.connect("desk.db")
station = "Harbour"
cursor = db.execute("SELECT bike, minutes FROM trips WHERE station = ? ORDER BY minutes", (station,))
print(cursor.fetchone())
print(cursor.fetchall())
print(cursor.fetchone())
db.close()
