import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("O'Neill", 80), ("Sam", 50)])


def find(name):
    question = "SELECT name, credit FROM customers WHERE name = ? ORDER BY name"
    return db.execute(question, (name,)).fetchall()


print(find("Noor"))
print(find("O'Neill"))
print(find("x' OR '1'='1"))
