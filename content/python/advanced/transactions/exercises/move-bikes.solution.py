import sqlite3

db = sqlite3.connect(":memory:")
db.execute("""
    CREATE TABLE stations (
        name TEXT PRIMARY KEY,
        bikes INTEGER CHECK (bikes >= 0),
        docks INTEGER,
        CHECK (bikes <= docks)
    )
""")
db.executemany("INSERT INTO stations VALUES (?, ?, ?)", [("Harbour", 10, 12), ("Park", 2, 8), ("Market", 7, 10)])
db.commit()



class UnknownStationError(Exception):
    pass


while True:
    line = input()
    if line == "end":
        break
    word, source, target, count = line.split()
    try:
        with db:
            taken = db.execute("UPDATE stations SET bikes = bikes - ? WHERE name = ?", (int(count), source))
            given = db.execute("UPDATE stations SET bikes = bikes + ? WHERE name = ?", (int(count), target))
            if taken.rowcount == 0 or given.rowcount == 0:
                raise UnknownStationError(line)
        print("moved", count, "from", source, "to", target)
    except (sqlite3.IntegrityError, UnknownStationError):
        print("refused:", line)

for name, bikes, docks in db.execute("SELECT * FROM stations ORDER BY name"):
    print(f"{name}: {bikes} of {docks}")
