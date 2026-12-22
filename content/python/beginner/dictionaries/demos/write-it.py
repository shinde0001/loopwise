prices = {"city": 15, "cargo": 40}

prices["electric"] = 30
print(prices["cargo"])

for kind, price in prices.items():
    print(kind, "costs", price, "cents per minute")
