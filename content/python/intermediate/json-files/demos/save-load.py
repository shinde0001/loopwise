import json

station = {"name": "Harbour", "locks": [1, 2, 3]}

with open("station.json", "w", encoding="utf-8") as f:
    json.dump(station, f)

with open("station.json", encoding="utf-8") as f:
    back = json.load(f)
print(back["name"], back["locks"][0])
