price = int(input())
percent = int(input())

hundredths = price * percent
hundredths += 50
discount = hundredths // 100

print(f"Discount: {discount}")
print(f"To pay: {price - discount}")
