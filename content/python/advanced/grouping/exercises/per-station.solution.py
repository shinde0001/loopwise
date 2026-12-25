import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    db.execute("INSERT INTO trips VALUES (?, ?, ?)", (int(bike), station, int(minutes)))

question = "SELECT station, COUNT(*) FROM trips GROUP BY station ORDER BY station"
for station, count in db.execute(question):
    print(f"{station}: {count}")
