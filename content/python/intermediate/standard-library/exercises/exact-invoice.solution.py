from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")

count = int(input())
total = Decimal("0.00")
for _ in range(count):
    total = total + Decimal(input())
tax = (total * Decimal("0.05")).quantize(CENT, rounding=ROUND_HALF_UP)
print("Sum:", total)
print("Tax:", tax)
print("To pay:", total + tax)
