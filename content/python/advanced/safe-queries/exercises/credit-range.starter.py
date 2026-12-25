import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [
    ("Noor", 300), ("O'Neill", 80), ("Sam", 50), ("Priyanka", 0), ("Amara", 120),
])

while True:
    line = input()
    if line == "end":
        break
    least, most = line.split()
    question = f"SELECT name, credit FROM customers WHERE credit >= {least} AND credit <= {most}"
    for name, credit in db.execute(question):
        print(name, credit)
