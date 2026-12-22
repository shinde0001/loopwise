from datetime import date, timedelta
from statistics import median

first = date(2026, 4, 1)
trips = {first: [25, 40], first + timedelta(days=1): [70], first + timedelta(days=2): [8, 12, 95]}

for day, minutes in trips.items():
    print(f"{day:%a %d %b}  trips: {len(minutes)}  middle: {median(minutes)}")
