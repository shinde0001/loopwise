station = {"name": "Harbour", "locks": [1, 2, 3]}

with open("station.txt", "w", encoding="utf-8") as f:
    f.write(str(station))

with open("station.txt", encoding="utf-8") as f:
    back = f.read()
print(back)
print(back["name"])
