import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER CHECK (credit >= 0))")
db.execute("CREATE TABLE trips (name TEXT, bike INTEGER, minutes INTEGER)")
db.execute("INSERT INTO customers VALUES ('Noor', 300), ('Sam', 50)")
db.commit()


def end_trip(name, bike, minutes):
    with db:
        db.execute("INSERT INTO trips VALUES (?, ?, ?)", (name, bike, minutes))
        db.execute("UPDATE customers SET credit = credit - ? WHERE name = ?", (minutes * 5, name))


for name, bike, minutes in [("Noor", 4, 12), ("Sam", 7, 25)]:
    try:
        end_trip(name, bike, minutes)
        print(name, "paid")
    except sqlite3.IntegrityError:
        print(name, "has not enough credit")
print(db.execute("SELECT * FROM customers ORDER BY name").fetchall())
print(db.execute("SELECT name, bike FROM trips ORDER BY name").fetchall())
