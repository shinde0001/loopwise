import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("O'Neill", 80), ("Sam", 50)])

part = "ne"
question = "SELECT name FROM customers WHERE name LIKE ? ORDER BY name"
print(db.execute(question, ("%" + part + "%",)).fetchall())
