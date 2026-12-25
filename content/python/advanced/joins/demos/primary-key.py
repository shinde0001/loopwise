import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stations (id INTEGER PRIMARY KEY, name TEXT)")
db.execute("INSERT INTO stations (name) VALUES ('Harbour')")
db.execute("INSERT INTO stations (name) VALUES ('Park')")
print(db.execute("SELECT * FROM stations ORDER BY id").fetchall())
db.execute("INSERT INTO stations VALUES (2, 'Market')")
