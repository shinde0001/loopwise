# The price of one trip, in cents.
START_FEE = 60

minutes = 25
cents_per_minute = 3
price = minutes * cents_per_minute
price = price + START_FEE
print(price)
