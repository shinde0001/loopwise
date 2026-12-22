import json

bikes = {7: "free", 12: "rented"}
back = json.loads(json.dumps(bikes))
print(back)
print(back.get(7), back.get("7"))

fixed = {int(number): state for number, state in back.items()}
print(fixed.get(7))
