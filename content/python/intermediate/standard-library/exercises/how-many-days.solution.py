from datetime import date

start = date.fromisoformat(input())
back = date.fromisoformat(input())
print(f"{(back - start).days} days, back on a {back:%A}")
