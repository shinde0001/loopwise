# All amounts are in cents.
trip = 160
percent = 12

discount = round(trip * percent / 100)
to_pay = trip - discount

print(f"Trip:     {trip / 100:.2f}")
print(f"Discount: {discount / 100:.2f}")
print(f"To pay:   {to_pay / 100:.2f}")
