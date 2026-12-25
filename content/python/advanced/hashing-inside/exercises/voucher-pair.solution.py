voucher = int(input())
prices = [int(part) for part in input().split()]

seen = set()
pair = None
for price in prices:
    if voucher - price in seen:
        pair = (voucher - price, price)
        break
    seen.add(price)

if pair is None:
    print("No pair")
else:
    print(f"{pair[0]} + {pair[1]} = {voucher}")
