bikes = {7: "free", 12: "broken", 31: "free"}

for bike in list(bikes):
    if bikes[bike] == "broken":
        del bikes[bike]

print(bikes)
