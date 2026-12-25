import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stations (name TEXT, docks INTEGER, free INTEGER)")
db.execute("""
    INSERT INTO stations VALUES
        ('Harbour', 12, 3), ('Park', 8, 0), ('Market', 10, 6), ('Museum', 6, 1)
""")
question = """
    SELECT name, free FROM stations
    WHERE free > 0
    ORDER BY free DESC
"""
for row in db.execute(question):
    print(row)
