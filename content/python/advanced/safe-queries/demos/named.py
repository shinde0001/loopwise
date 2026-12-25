import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("O'Neill", 80), ("Sam", 50)])

question = """
    SELECT name, credit FROM customers
    WHERE credit >= :least AND credit <= :most
    ORDER BY credit DESC
"""
print(db.execute(question, {"least": 50, "most": 100}).fetchall())
print(db.execute(question, {"most": 400, "least": 100}).fetchall())
