import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.execute("""
    INSERT INTO trips VALUES
        (4, 'Harbour', 12), (7, 'Park', 25), (9, 'Harbour', 31),
        (4, 'Market', 8), (12, 'Park', 40), (7, 'Harbour', 19)
""")

question = """
    SELECT bike, minutes FROM trips
    WHERE station = 'Harbour'
    ORDER BY minutes DESC
"""
for bike, minutes in db.execute(question):
    print(bike, minutes)
