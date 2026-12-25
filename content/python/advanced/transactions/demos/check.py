import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER CHECK (credit >= 0))")
db.execute("INSERT INTO customers VALUES ('Sam', 50)")
print("Sam has 50")
db.execute("UPDATE customers SET credit = credit - 125 WHERE name = 'Sam'")
print("never printed")
