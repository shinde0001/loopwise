def add_fee(prices):
    for i in range(len(prices)):
        prices[i] = prices[i] + 50


today = [300, 450]
add_fee(today)
print(today)
