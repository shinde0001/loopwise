import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.execute("""
    INSERT INTO trips VALUES
        (4, 'Harbour', 12), (7, 'Park', 25), (9, 'Harbour', 31),
        (4, 'Market', 8), (12, 'Park', 40), (7, 'Harbour', 19)
""")

without = """
    SELECT bike, station, minutes FROM trips
    WHERE station = 'Park' OR station = 'Market' AND minutes > 30
    ORDER BY minutes
"""
with_brackets = """
    SELECT bike, station, minutes FROM trips
    WHERE (station = 'Park' OR station = 'Market') AND minutes > 30
    ORDER BY minutes
"""
print("without brackets:")
for row in db.execute(without):
    print(row)
print("with brackets:")
for row in db.execute(with_brackets):
    print(row)
