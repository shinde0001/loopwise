bikes = {7: "free", 12: "broken", 31: "free"}

for bike, state in bikes.items():
    if state == "broken":
        del bikes[bike]

print(bikes)
