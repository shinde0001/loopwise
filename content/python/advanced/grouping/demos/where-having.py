import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", [
    (4, "Harbour", 12), (7, "Park", 25), (9, "Harbour", 31),
    (4, "Market", 8), (12, "Park", 40), (7, "Harbour", 19),
])

where = """
    SELECT station, COUNT(*) FROM trips
    WHERE minutes > 20
    GROUP BY station
    ORDER BY station
"""
having = """
    SELECT station, COUNT(*) FROM trips
    GROUP BY station
    HAVING COUNT(*) > 1
    ORDER BY station
"""
print("WHERE: ", db.execute(where).fetchall())
print("HAVING:", db.execute(having).fetchall())
