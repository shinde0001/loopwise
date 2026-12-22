# file: main.py
import json

wanted = input()

with open("stations.json", encoding="utf-8") as f:
    stations = json.load(f)

for station in stations:
    if station["name"] == wanted:
        locks = len(station["locks"])
        sunday = station["hours"]["sunday"]
        if sunday is None:
            sunday = "closed"
        print(f"{wanted}: {locks} locks, Sunday {sunday}")
        break
else:
    print(f"There is no station {wanted}.")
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
