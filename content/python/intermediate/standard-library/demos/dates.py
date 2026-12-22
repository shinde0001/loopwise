from datetime import date

start = date(2026, 2, 27)
back = date(2026, 3, 3)

print(start)
print((back - start).days)
print(start.strftime("%A"))
print(start < back)
