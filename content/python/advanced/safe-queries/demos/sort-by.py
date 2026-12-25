import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("O'Neill", 80), ("Sam", 50)])

ALLOWED = {"name": "name", "credit": "credit DESC, name"}


def all_customers(sort):
    if sort not in ALLOWED:
        return "cannot sort by " + sort
    return db.execute("SELECT name, credit FROM customers ORDER BY " + ALLOWED[sort]).fetchall()


print(all_customers("credit"))
print(all_customers("credit; DELETE FROM customers"))
