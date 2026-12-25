import sqlite3

db = sqlite3.connect("repairs.db")
db.execute("CREATE TABLE IF NOT EXISTS repairs (bike INTEGER, part TEXT, cents INTEGER)")
done_today = [(4, "brake", 1500), (9, "chain", 900), (4, "light", 400)]
db.executemany("INSERT INTO repairs VALUES (?, ?, ?)", done_today)
db.commit()

bike = 4
cursor = db.execute("SELECT part, cents FROM repairs WHERE bike = ? ORDER BY cents DESC", (bike,))
for part, cents in cursor:
    print(part, cents)
db.close()
