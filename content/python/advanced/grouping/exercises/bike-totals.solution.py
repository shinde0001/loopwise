import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    db.execute("INSERT INTO trips VALUES (?, ?, ?)", (int(bike), station, int(minutes)))

question = """
    SELECT bike, SUM(minutes) AS total, MAX(minutes)
    FROM trips
    GROUP BY bike
    HAVING COUNT(*) >= 2
    ORDER BY total DESC, bike
"""
rows = db.execute(question).fetchall()
if not rows:
    print("no bike with two trips")
for bike, total, longest in rows:
    print(f"bike {bike}: {total} minutes, longest {longest}")
