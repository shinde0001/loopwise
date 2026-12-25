import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.execute("CREATE TABLE trips (name TEXT, bike INTEGER, minutes INTEGER)")
db.execute("INSERT INTO customers VALUES ('Noor', 300)")
db.commit()


def charge(name, cents):
    db.execute("UPDATE customers SET credit = credit - ? WHERE name = ?", (cents, name))
    db.commit()


def store_trip(name, bike, minutes):
    db.execute("INSERT INTO trip VALUES (?, ?, ?)", (name, bike, minutes))
    db.commit()


try:
    charge("Noor", 60)
    store_trip("Noor", 4, 12)
except sqlite3.OperationalError as error:
    print("stopped:", error)
print(db.execute("SELECT * FROM customers").fetchall())
print(db.execute("SELECT * FROM trips").fetchall())
