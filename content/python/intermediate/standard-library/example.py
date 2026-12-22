from datetime import date, timedelta
from statistics import mean, median
import textwrap

minutes = [12, 15, 18, 20, 600]
print("Average:", mean(minutes))
print("Middle:", median(minutes))

start = date.fromisoformat("2026-02-27")
back = date(2026, 3, 3)
days = (back - start).days
print(f"{start:%A}, {days} days")

reminder = start + timedelta(days=30)
print("Reminder on", reminder)

note = "Please bring the bike back to the station where you took it."
print(textwrap.fill(note, width=30))
