# The price rules of the office, for one long trip.
import math

minutes = 284
blocks = math.ceil(minutes / 10)
price = 100 + blocks * 150
to_pay = min(price, 2000)

print(f"Started blocks of 10 minutes: {blocks}")
print(f"Price by the rules: {price} cents")
print(f"To pay, at most 2000: {to_pay} cents")
