import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE repairs (bike INTEGER, part TEXT, cents INTEGER)")
db.executemany("INSERT INTO repairs VALUES (?, ?, ?)", [
    (4, "brake", 1500), (9, "battery", 9000), (4, "light", 400),
    (7, "brake", 1500), (9, "brake", 1500), (4, "chain", 900),
])
question = """
    SELECT part, COUNT(*) AS times, SUM(cents) AS cost
    FROM repairs
    GROUP BY part
    ORDER BY cost DESC
"""
for part, times, cost in db.execute(question):
    print(f"{part}: {times} times, {cost} cents")
