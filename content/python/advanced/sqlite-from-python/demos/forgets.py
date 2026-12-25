import sqlite3

print("--- first start ---")
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.execute("INSERT INTO trips VALUES (4, 'Harbour', 12)")
for row in db.execute("SELECT * FROM trips ORDER BY bike"):
    print(row)
db.close()

print("--- after lunch ---")
db = sqlite3.connect(":memory:")
for row in db.execute("SELECT * FROM trips ORDER BY bike"):
    print(row)
