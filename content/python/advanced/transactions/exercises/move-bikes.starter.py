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

while True:
    line = input()
    if line == "end":
        break
    word, source, target, count = line.split()
    db.execute("UPDATE stations SET bikes = bikes - ? WHERE name = ?", (int(count), source))
    db.execute("UPDATE stations SET bikes = bikes + ? WHERE name = ?", (int(count), target))
    db.commit()
    print("moved", count, "from", source, "to", target)

for name, bikes, docks in db.execute("SELECT * FROM stations ORDER BY name"):
    print(f"{name}: {bikes} of {docks}")
