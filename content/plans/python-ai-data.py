"""The four datasets of Python AI & Real Work. Pure Python (random.Random(0)), the same on every run.
Lessons copy the CSV text of the dataset they need into their own folder. Run: python3 python-ai-data.py trips|trips_dirty|members|messages|houses"""
import math, random, sys

def make_trips(dirty=False):
    """3 stations x 60 days = 180 rows. trips = bike trips of that day (whole number)."""
    r = random.Random(0)
    base = {"Harbour": 120, "Station Square": 150, "Hill Park": 80}
    rows = []
    for day in range(60):
        month, d = (1, day + 1) if day < 31 else (2, day - 30)
        date = f"2025-{month:02d}-{d:02d}"
        weather = r.choices(["sunny", "cloudy", "rain"], [4, 3, 3])[0]
        temp = round(4 + 0.35 * day + r.uniform(-3, 3))
        for station, b in base.items():
            n = b + 4 * temp + {"sunny": 25, "cloudy": 0, "rain": -45}[weather] + round(r.gauss(0, 8))
            rows.append([date, station, weather, temp, max(n, 0)])
    if dirty:
        for i in (5, 41, 97):
            rows[i][3] = ""                      # missing temperature
        rows[60][4] = -30                         # impossible count
        rows[130][4] = 9999                       # impossible count
        rows.append(list(rows[10]))               # duplicate row
        rows.append(list(rows[77]))               # duplicate row
    return ["date", "station", "weather", "temperature", "trips"], rows

def make_members():
    """200 members. left = 1 if the member left within a year."""
    r = random.Random(0)
    rows = []
    for i in range(200):
        months = r.randint(1, 48)
        rides = max(0, round(r.gauss(14, 8)))
        complaints = r.choices([0, 1, 2, 3, 4], [50, 25, 13, 8, 4])[0]
        z = -0.5 + 0.9 * complaints - 0.12 * rides + r.gauss(0, 0.6)
        rows.append([f"M{i + 1:03d}", months, rides, complaints, int(r.random() < 1 / (1 + math.exp(-z)))])
    return ["member", "months", "rides_per_month", "complaints", "left"], rows

def make_messages():
    """120 short texts. spam = 1 for unwanted mail."""
    r = random.Random(0)
    spam_parts = ["free", "win", "prize", "urgent", "click now", "cheap", "offer", "limited", "you won", "bonus"]
    ham_parts = ["the bike", "station", "pickup", "returned", "thanks", "ride", "helmet", "booking", "tomorrow", "see you"]
    shared = ["please", "today", "your", "account", "reply", "ride"]
    rows = []
    for i in range(120):
        spam = int(r.random() < 0.4)
        words = r.sample(spam_parts if spam else ham_parts, 2) + r.sample(shared, 2)
        if r.random() < 0.15:                      # some messages look like the other kind
            words[0] = r.choice(ham_parts if spam else spam_parts)
        r.shuffle(words)
        rows.append([" ".join(words), spam])
    return ["text", "spam"], rows

def make_houses():
    """150 houses. price in thousands."""
    r = random.Random(0)
    rows = []
    for i in range(150):
        size = r.randint(40, 200)
        rooms = max(1, min(8, round(size / 35 + r.gauss(0, 0.7))))
        age = r.randint(0, 80)
        price = round(30 + 2.1 * size + 6 * rooms - 0.9 * age + r.gauss(0, 15))
        rows.append([size, rooms, age, price])
    return ["size", "rooms", "age", "price"], rows

def csv(name):
    head, rows = {"trips": make_trips, "trips_dirty": lambda: make_trips(True), "members": make_members, "messages": make_messages, "houses": make_houses}[name]()
    return "\n".join([",".join(head)] + [",".join(str(c) for c in row) for row in rows]) + "\n"

if __name__ == "__main__":
    sys.stdout.write(csv(sys.argv[1]))
