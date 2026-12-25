import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [
    ("Noor", 300), ("O'Neill", 80), ("Sam", 50), ("Priyanka", 0), ("Amara", 120),
])

question = """
    SELECT name, credit FROM customers
    WHERE credit >= :least AND credit <= :most
    ORDER BY credit DESC, name
"""
while True:
    line = input()
    if line == "end":
        break
    parts = line.split()
    if len(parts) != 2 or not all(p.isdigit() for p in parts):
        print("bad line:", line)
        continue
    rows = db.execute(question, {"least": int(parts[0]), "most": int(parts[1])}).fetchall()
    if not rows:
        print("nobody")
    for name, credit in rows:
        print(name, credit)
