import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.execute("""
    INSERT INTO trips VALUES
        (4, 'Harbour', 12), (7, 'Park', 25), (9, 'Habour', 31), (7, 'Harbour', 19)
""")
for row in db.execute("SELECT station, minutes FROM trips WHERE station = 'Harbour' ORDER BY minutes"):
    print(row)
