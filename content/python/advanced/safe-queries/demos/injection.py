import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("O'Neill", 80), ("Sam", 50)])


def find(name):
    question = f"SELECT name, credit FROM customers WHERE name = '{name}' ORDER BY name"
    print(question)
    return db.execute(question).fetchall()


print(find("x' OR '1'='1"))
