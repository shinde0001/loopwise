# file: main.py
import json

with open("stations.json", encoding="utf-8") as f:
    stations = json.load(f)

for station in stations:
    if station["name"] == "Museum":
        station["locks"].append(23)
        station["hours"]["sunday"] = "10-16"

text = json.dumps(stations, indent=2, ensure_ascii=False)
with open("stations.json", "w", encoding="utf-8") as f:
    f.write(text)
print(text)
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
