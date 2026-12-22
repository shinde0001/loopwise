def with_fee(prices, fee):
    new_prices = []
    for price in prices:
        new_prices.append(price + fee)
    return new_prices


count = int(input())
normal = []
for number in range(count):
    normal.append(int(input()))
fee = int(input())

weekend = with_fee(normal, fee)
print("Normal:", normal)
print("Weekend:", weekend)
