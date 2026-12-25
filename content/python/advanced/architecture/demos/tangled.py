import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE bikes (station TEXT, free INTEGER)")
db.execute("INSERT INTO bikes VALUES ('Park', 2)")


def rent(station, minutes):
    free = db.execute("SELECT free FROM bikes WHERE station = ?", (station,)).fetchone()[0]
    if free == 0:
        print("<p>no bike at " + station + "</p>")
        return
    db.execute("UPDATE bikes SET free = free - 1 WHERE station = ?", (station,))
    price = 0 if minutes <= 30 else 100 + 10 * (minutes - 30)
    if minutes > 120:
        price = price * 9 // 10
    print("<p>bike from " + station + ", " + str(price) + " cents</p>")


rent("Park", 45)
rent("Park", 150)
rent("Park", 10)
