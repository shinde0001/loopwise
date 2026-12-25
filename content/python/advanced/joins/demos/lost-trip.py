import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stations (id INTEGER PRIMARY KEY, name TEXT)")
db.execute("CREATE TABLE trips (bike INTEGER, station_id INTEGER, minutes INTEGER)")
db.execute("INSERT INTO stations VALUES (1, 'Harbour'), (2, 'Park')")
db.execute("INSERT INTO trips VALUES (4, 1, 12), (7, 2, 25), (9, 5, 31)")
print(len(db.execute("SELECT * FROM trips").fetchall()), "trips")
joined = db.execute("SELECT * FROM trips JOIN stations ON trips.station_id = stations.id").fetchall()
print(len(joined), "trips with a station")
