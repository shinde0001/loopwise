import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [("Noor", 300), ("O'Neill", 80), ("Sam", 50)])


def find(name):
    question = f"SELECT name, credit FROM customers WHERE name = '{name}'"
    return db.execute(question).fetchall()


try:
    find("x'; DELETE FROM customers; --")
except sqlite3.Warning as error:
    print("refused:", error)
print(len(db.execute("SELECT * FROM customers").fetchall()), "customers left")
