bikes = [
    {"id": 7, "state": "ok", "station": "Park"},
    {"id": 12, "state": "broken", "station": "Harbour"},
    {"id": 31, "state": "ok", "station": "Park"},
]

by_id = {bike["id"]: bike for bike in bikes}

print(by_id[12]["station"])
print(31 in by_id, 99 in by_id)
