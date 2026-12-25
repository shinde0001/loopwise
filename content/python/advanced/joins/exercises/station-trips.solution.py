import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stations (id INTEGER PRIMARY KEY, name TEXT)")
db.execute("CREATE TABLE trips (bike INTEGER, station_id INTEGER, minutes INTEGER)")
db.executemany("INSERT INTO stations VALUES (?, ?)", [(1, "Harbour"), (2, "Park"), (3, "Market"), (4, "Museum")])
while True:
    line = input()
    if line == "end":
        break
    bike, station_id, minutes = line.split()
    db.execute("INSERT INTO trips VALUES (?, ?, ?)", (int(bike), int(station_id), int(minutes)))

wanted = input()
station = db.execute("SELECT id FROM stations WHERE name = ?", (wanted,)).fetchone()
question = """
    SELECT trips.bike, trips.minutes
    FROM trips JOIN stations ON trips.station_id = stations.id
    WHERE stations.name = ?
    ORDER BY trips.minutes DESC, trips.bike
"""
rows = db.execute(question, (wanted,)).fetchall()
if station is None:
    print("no station", wanted)
elif not rows:
    print("no trips from", wanted)
for bike, minutes in rows:
    print(f"bike {bike}, {minutes} minutes")
