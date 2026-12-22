# file: main.py
import json

with open("stations.json", encoding="utf-8") as f:
    stations = json.load(f)

for station in stations:
    print(station["name"], len(station["locks"]), station["hours"]["sunday"])
# file: stations.json
[
  {
    "name": "Harbour",
    "locks": [1, 2, 3, 4],
    "hours": {"weekday": "6-23", "sunday": "8-20"}
  },
  {
    "name": "Museum",
    "locks": [21, 22],
    "hours": {"weekday": "9-18", "sunday": null}
  }
]
