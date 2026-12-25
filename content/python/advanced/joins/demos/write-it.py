import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE bikes (id INTEGER PRIMARY KEY, kind TEXT)")
db.execute("CREATE TABLE repairs (bike_id INTEGER, part TEXT, cents INTEGER)")
db.executemany("INSERT INTO bikes VALUES (?, ?)", [(4, "city"), (7, "cargo"), (9, "electric")])
db.executemany("INSERT INTO repairs VALUES (?, ?, ?)", [(4, "brake", 1500), (9, "battery", 9000), (4, "light", 400)])
question = """
    SELECT bikes.id, bikes.kind, repairs.part
    FROM bikes JOIN repairs ON repairs.bike_id = bikes.id
    ORDER BY bikes.id, repairs.part
"""
for row in db.execute(question):
    print(row)
