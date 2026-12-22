prices = {"city": 15, "cargo": 40}
orders = ["city;20", "cargo;abc", "city;-5", "cargo;3"]

for order in orders:
    kind, text = order.split(";")
    try:
        minutes = int(text)
    except ValueError:
        print(f"{order}: this is not a whole number")
        continue
    print(f"{order}: {prices[kind] * minutes} cents")
