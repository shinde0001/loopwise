minutes = int(input())

if minutes <= 30:
    price = 150
elif minutes <= 60:
    price = 250
else:
    price = 250 + (minutes - 60) * 5
    if price > 2000:
        price = 2000

print(f"Price: {price} cents")
