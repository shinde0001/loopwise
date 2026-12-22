prices = {"city": 15, "cargo": 40, "electric": 30}
kind = input()

if kind in prices:
    print(f"{kind}: {prices[kind]} cents per minute")
else:
    print(f"We have no {kind} bike.")
