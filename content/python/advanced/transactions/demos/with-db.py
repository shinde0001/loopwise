import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER CHECK (credit >= 0))")
db.execute("CREATE TABLE trips (name TEXT, bike INTEGER, minutes INTEGER)")
db.execute("INSERT INTO customers VALUES ('Noor', 300), ('Sam', 50)")
db.commit()

with db:
    db.execute("INSERT INTO trips VALUES ('Noor', 4, 12)")
    db.execute("UPDATE customers SET credit = credit - 60 WHERE name = 'Noor'")
try:
    with db:
        db.execute("INSERT INTO trips VALUES ('Sam', 7, 25)")
        db.execute("UPDATE customers SET credit = credit - 125 WHERE name = 'Sam'")
except sqlite3.IntegrityError as error:
    print("refused:", error)
print(db.execute("SELECT * FROM customers ORDER BY name").fetchall())
print(db.execute("SELECT * FROM trips").fetchall())
