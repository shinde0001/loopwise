import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("O'Neill", 80), ("Sam", 50)])

try:
    db.execute("SELECT * FROM ?", ("customers",))
except sqlite3.OperationalError as error:
    print("table:", error)
rows = db.execute("SELECT name FROM customers ORDER BY ?", ("credit",)).fetchall()
print("sorted by a text:", len(rows), "rows, in no promised order")
