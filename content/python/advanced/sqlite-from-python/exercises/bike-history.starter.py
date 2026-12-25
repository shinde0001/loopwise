import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
while True:
    line = input()
    if line == "end":
        break
    bike, station, minutes = line.split()
    # Put this trip into the table.

wanted = int(input())
# Ask for the trips of this bike, and print them.
