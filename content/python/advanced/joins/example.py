import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stations (id INTEGER PRIMARY KEY, name TEXT)")
db.execute("CREATE TABLE trips (bike INTEGER, station_id INTEGER, minutes INTEGER)")
db.executemany("INSERT INTO stations (name) VALUES (?)", [("Harbour",), ("Park",), ("Museum",)])
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", [(4, 1, 12), (7, 2, 25), (9, 1, 31)])
question = """
    SELECT stations.name, trips.bike, trips.minutes
    FROM stations LEFT JOIN trips ON trips.station_id = stations.id
    ORDER BY stations.name, trips.minutes
"""
for row in db.execute(question):
    print(row)
