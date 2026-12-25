import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [
    ("Noor", 300), ("O'Neill", 80), ("Sam", 50), ("Priyanka", 0), ("Amara", 120),
])

while True:
    sort = input()
    if sort == "end":
        break
    question = "SELECT name, credit FROM customers ORDER BY " + sort
    print(db.execute(question).fetchall())
