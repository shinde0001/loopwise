import sqlite3

desk = sqlite3.connect("hire.db")
desk.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
desk.execute("INSERT INTO customers VALUES ('Noor', 300)")
desk.commit()
office = sqlite3.connect("hire.db")

desk.execute("UPDATE customers SET credit = 240 WHERE name = 'Noor'")
print("desk sees:  ", desk.execute("SELECT credit FROM customers").fetchone())
print("office sees:", office.execute("SELECT credit FROM customers").fetchone())
desk.commit()
print("after commit")
print("office sees:", office.execute("SELECT credit FROM customers").fetchone())
