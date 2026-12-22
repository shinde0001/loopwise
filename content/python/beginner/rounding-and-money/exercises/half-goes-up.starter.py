price = int(input())
percent = int(input())

discount = round(price * percent / 100)

print(f"Discount: {discount}")
print(f"To pay: {price - discount}")
