import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER CHECK (credit >= 0))")
db.execute("CREATE TABLE trips (name TEXT, bike INTEGER, minutes INTEGER)")
db.execute("INSERT INTO customers VALUES ('Sam', 50)")
db.commit()

try:
    db.execute("INSERT INTO trips VALUES ('Sam', 7, 25)")
    db.execute("UPDATE customers SET credit = credit - 125 WHERE name = 'Sam'")
    db.commit()
except sqlite3.IntegrityError:
    db.rollback()
    print("refused, everything undone")
print(db.execute("SELECT * FROM customers").fetchall())
print(db.execute("SELECT * FROM trips").fetchall())
