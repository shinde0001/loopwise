prices = {"city": 15, "cargo": 40}
prices["electric"] = 30
prices["city"] = 18
total = 0
for kind, price in prices.items():
    total = total + price
print(total)
