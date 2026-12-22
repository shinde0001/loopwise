import json

station = {"name": "Café Corner", "locks": [1, 2]}
print(json.dumps(station))
print(json.dumps(station, indent=2, ensure_ascii=False))
