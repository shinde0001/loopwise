import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("O'Neill", 80), ("Sam", 50)])
SORTABLE = {"name": "name", "credit": "credit DESC"}


def customers_above(least, sort):
    order = SORTABLE.get(sort, "name")
    question = "SELECT name, credit FROM customers WHERE credit >= :least ORDER BY " + order
    return db.execute(question, {"least": least}).fetchall()


print(customers_above(60, "credit"))
print(customers_above(0, "x; DROP TABLE customers"))
