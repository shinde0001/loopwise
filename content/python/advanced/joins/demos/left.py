import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stations (id INTEGER PRIMARY KEY, name TEXT, docks INTEGER)")
db.execute("CREATE TABLE trips (bike INTEGER, station_id INTEGER, minutes INTEGER)")
db.execute("INSERT INTO stations VALUES (1, 'Harbour', 12), (2, 'Park', 8), (3, 'Market', 10), (4, 'Museum', 6)")
db.execute("INSERT INTO trips VALUES (4, 1, 12), (7, 2, 25), (9, 1, 31), (4, 3, 8), (12, 2, 40), (7, 1, 19)")

question = """
    SELECT stations.name, trips.bike
    FROM stations JOIN trips ON trips.station_id = stations.id
    ORDER BY stations.name, trips.bike
"""
print(db.execute(question).fetchall())
question = """
    SELECT stations.name, trips.bike
    FROM stations LEFT JOIN trips ON trips.station_id = stations.id
    ORDER BY stations.name, trips.bike
"""
print(db.execute(question).fetchall())
