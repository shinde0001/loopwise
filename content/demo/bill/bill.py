prices = [120, 45, 80]
total = 0

for price in prices:
    total = total + price

if total > 200:
    total = total - 20

print("Please pay", total)
