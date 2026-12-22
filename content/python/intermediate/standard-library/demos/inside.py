from datetime import date, timedelta

day = date(2026, 2, 27)
week = timedelta(days=7)
dates = []
for n in range(3):
    dates.append(day.isoformat())
    day = day + week
print(dates)
