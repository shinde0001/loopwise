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

question = """
    SELECT stations.name, COUNT(*), SUM(trips.minutes)
    FROM trips JOIN stations ON trips.station_id = stations.id
    GROUP BY stations.name
    ORDER BY stations.name
"""
for name, count, total in db.execute(question):
    print(f"{name}: trips {count}, minutes {total}")
