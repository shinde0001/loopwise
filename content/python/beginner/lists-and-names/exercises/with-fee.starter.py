def with_fee(prices, fee):
    for i in range(len(prices)):
        prices[i] = prices[i] + fee
    return prices


count = int(input())
normal = []
for number in range(count):
    normal.append(int(input()))
fee = int(input())

weekend = with_fee(normal, fee)
print("Normal:", normal)
print("Weekend:", weekend)
