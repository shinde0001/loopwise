import os
import sqlite3

db = sqlite3.connect("hire.db")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.execute("INSERT INTO customers VALUES ('Noor', 300)")
db.commit()
print("before:", os.path.exists("hire.db-journal"))
db.execute("UPDATE customers SET credit = 240 WHERE name = 'Noor'")
print("during:", os.path.exists("hire.db-journal"))
db.commit()
print("after: ", os.path.exists("hire.db-journal"))
