import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.execute("INSERT INTO customers VALUES ('Noor', 300), ('Sam', 50), ('Priyanka', 120)")
cursor = db.execute("UPDATE customers SET credit = 0")
print("changed:", cursor.rowcount)
print(db.execute("SELECT * FROM customers ORDER BY name").fetchall())
