# file: main.py
import json

data = {"name": "Harbour", "bikes": {7, 12}}

try:
    with open("station.json", "w", encoding="utf-8") as f:
        json.dump(data, f)
except TypeError as e:
    print("Problem:", e)

with open("station.json", encoding="utf-8") as f:
    print(f.read())
# file: station.json
{"name": "Harbour", "bikes": [7, 12, 31]}
