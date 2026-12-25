import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER CHECK (credit >= 0))")
db.execute("CREATE TABLE trips (name TEXT, bike INTEGER, minutes INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("Sam", 50), ("Priyanka", 0)])
db.commit()



class NoCustomerError(Exception):
    pass


while True:
    line = input()
    if line == "end":
        break
    name, bike, minutes = line.split()
    price = int(minutes) * 5
    try:
        with db:
            db.execute("INSERT INTO trips VALUES (?, ?, ?)", (name, int(bike), int(minutes)))
            cursor = db.execute("UPDATE customers SET credit = credit - ? WHERE name = ?", (price, name))
            if cursor.rowcount == 0:
                raise NoCustomerError(name)
        print(name, "paid", price)
    except sqlite3.IntegrityError:
        print(f"{name}: not enough credit")
    except NoCustomerError:
        print("no customer", name)

for name, credit in db.execute("SELECT name, credit FROM customers ORDER BY name"):
    print(f"{name}: {credit}")
print("trips stored:", len(db.execute("SELECT * FROM trips").fetchall()))
