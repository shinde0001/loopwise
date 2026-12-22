for minutes in range(10, 40, 10):
    price = 100 + minutes * 15

if price > 500:
    message = "a long trip"

print(minutes, price, message)
