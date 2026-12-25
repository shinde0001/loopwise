import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [
    ("Noor", 300), ("O'Neill", 80), ("Sam", 50), ("Priyanka", 0), ("Amara", 120),
])

ALLOWED = {"name": "name", "credit": "credit DESC, name"}

while True:
    sort = input()
    if sort == "end":
        break
    if sort not in ALLOWED:
        print("cannot sort by", sort)
        continue
    question = "SELECT name, credit FROM customers ORDER BY " + ALLOWED[sort]
    print(db.execute(question).fetchall())
