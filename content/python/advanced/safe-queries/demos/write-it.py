import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE bikes (number INTEGER PRIMARY KEY, kind TEXT, note TEXT)")
db.executemany("INSERT INTO bikes VALUES (?, ?, ?)", [
    (4, "city", "new brakes"), (7, "cargo", "Sam's favourite"), (9, "city", ""),
])


def bikes_of_kind(kind):
    question = "SELECT number, note FROM bikes WHERE kind = :kind ORDER BY number"
    return db.execute(question, {"kind": kind}).fetchall()


typed = "city"
for number, note in bikes_of_kind(typed):
    print(number, repr(note))
