from datetime import datetime

day = datetime.strptime("27.02.2026", "%d.%m.%Y").date()
print(day)
print(day.strftime("%d/%m/%Y"))
print(f"{day:%d %B %Y}")
