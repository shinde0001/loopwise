import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stock (part TEXT PRIMARY KEY, count INTEGER CHECK (count >= 0))")
db.execute("CREATE TABLE repairs (bike INTEGER, part TEXT)")
db.execute("INSERT INTO stock VALUES ('brake', 2), ('chain', 0)")
db.commit()


def repair(bike, part):
    try:
        with db:
            db.execute("INSERT INTO repairs VALUES (?, ?)", (bike, part))
            db.execute("UPDATE stock SET count = count - 1 WHERE part = ?", (part,))
        print("bike", bike, "got a new", part)
    except sqlite3.IntegrityError:
        print("no", part, "in stock for bike", bike)


repair(4, "brake")
repair(9, "chain")
print(db.execute("SELECT * FROM stock ORDER BY part").fetchall())
print(db.execute("SELECT * FROM repairs").fetchall())
