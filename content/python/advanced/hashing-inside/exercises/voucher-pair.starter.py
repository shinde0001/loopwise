voucher = int(input())
prices = [int(part) for part in input().split()]

# Find two rides that together cost exactly the voucher.
print(voucher, prices)
