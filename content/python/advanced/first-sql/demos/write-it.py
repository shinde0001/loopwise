import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE bikes (number INTEGER, kind TEXT, km INTEGER)")
db.execute("""
    INSERT INTO bikes VALUES
        (4, 'city', 1200), (7, 'cargo', 300), (9, 'city', 2500),
        (12, 'electric', 800), (15, 'city', 90)
""")

question = """
    SELECT number, km FROM bikes
    WHERE kind = 'city'
    ORDER BY km DESC
"""
for number, km in db.execute(question):
    print("bike", number, "has", km, "km")
