# One price, handled in two ways.
price = 1.408

print(f"Shown: {price:.2f}")
print(f"Stored: {price}")
print(f"Three trips: {price * 3:.2f}")

cents = round(price * 100)
print(f"In cents: {cents}")

total = cents * 3
print(f"Three trips: {total / 100:.2f}")
