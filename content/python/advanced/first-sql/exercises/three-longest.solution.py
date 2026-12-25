import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")

# This part puts each line of the input into the table.
# The next lesson explains it. You do not need to change it.
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    db.execute("INSERT INTO trips VALUES (?, ?, ?)", (int(bike), station, int(minutes)))

# Your part:
question = """
    SELECT bike, minutes FROM trips
    ORDER BY minutes DESC, bike
    LIMIT 3
"""
for bike, minutes in db.execute(question):
    print(f"bike {bike}: {minutes} minutes")
