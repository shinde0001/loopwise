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
    SELECT bike, SUM(minutes), MAX(minutes)
    FROM trips
    GROUP BY bike
    ORDER BY bike
"""
for bike, total, longest in db.execute(question):
    print(f"bike {bike}: {total} minutes, longest {longest}")
