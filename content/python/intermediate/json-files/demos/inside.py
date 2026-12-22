import json

station = {"name": "Harbour", "locks": [1, 2]}
text = json.dumps(station)
back = json.loads(text)
back["locks"].append(3)
print(station["locks"])
