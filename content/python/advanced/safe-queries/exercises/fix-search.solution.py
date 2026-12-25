import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [
    ("Noor", 300), ("O'Neill", 80), ("Sam", 50), ("Priyanka", 0), ("Amara", 120),
])


def find(name):
    question = "SELECT credit FROM customers WHERE name = ?"
    return db.execute(question, (name,)).fetchone()


while True:
    name = input()
    if name == "end":
        break
    row = find(name)
    if row is None:
        print("no customer", name)
    else:
        print(f"{name}: {row[0]}")
