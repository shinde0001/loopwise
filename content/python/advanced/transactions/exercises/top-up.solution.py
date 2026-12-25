import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER CHECK (credit >= 0))")
db.execute("CREATE TABLE trips (name TEXT, bike INTEGER, minutes INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("Sam", 50), ("Priyanka", 0)])
db.commit()

while True:
    line = input()
    if line == "end":
        break
    name, cents = line.split()
    cursor = db.execute("UPDATE customers SET credit = credit + ? WHERE name = ?", (int(cents), name))
    if cursor.rowcount == 0:
        print("no customer", name)
db.commit()

for name, credit in db.execute("SELECT name, credit FROM customers ORDER BY name"):
    print(f"{name}: {credit}")
