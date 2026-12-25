import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", [
    (4, "Harbour", 12), (7, "Park", 25), (9, "Harbour", 31),
    (4, "Market", 8), (12, "Park", 40), (7, "Harbour", 19),
])

counts = {}
for station, minutes in db.execute("SELECT station, minutes FROM trips"):
    if station not in counts:
        counts[station] = [0, 0]
    counts[station][0] += 1
    counts[station][1] += minutes
for station in sorted(counts):
    print(station, counts[station][0], counts[station][1])
