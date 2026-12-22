prices = {"city": 15, "cargo": 40}
for line in ["city;10", "tandem;10", "cargo", "city;ten"]:
    parts = line.split(";")
    try:
        print(prices[parts[0]] * int(parts[1]), "cents")
    except KeyError as error:
        print("No such bike:", error)
    except (IndexError, ValueError) as error:
        print("Cannot use this line:", error)
