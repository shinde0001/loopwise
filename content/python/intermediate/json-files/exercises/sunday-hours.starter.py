# file: main.py
import json

wanted = input()

with open("stations.json", encoding="utf-8") as f:
    stations = json.load(f)

# Find the station here.
# file: stations.json
[
  {
    "name": "Harbour",
    "locks": [1, 2, 3, 4],
    "hours": {"weekday": "6-23", "sunday": "8-20"}
  },
  {
    "name": "Café Corner",
    "locks": [],
    "hours": {"weekday": "7-22", "sunday": "9-17"}
  },
  {
    "name": "Museum",
    "locks": [21, 22],
    "hours": {"weekday": "9-18", "sunday": null}
  }
]
