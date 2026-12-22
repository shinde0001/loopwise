import json

station = {
    "name": "Café Corner",
    "locks": [1, 2, 3],
    "hours": {"weekday": "7-22", "sunday": None},
}

text = json.dumps(station, indent=2, ensure_ascii=False)
with open("station.json", "w", encoding="utf-8") as f:
    f.write(text)

with open("station.json", encoding="utf-8") as f:
    back = json.load(f)
print(back["name"], len(back["locks"]))
print(back["hours"]["sunday"])
print(back == station)
