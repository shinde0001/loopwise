from decimal import Decimal, ROUND_HALF_UP

cent = Decimal("0.01")
tax = Decimal("0.50") * Decimal("0.05")

print(tax)
print(tax.quantize(cent))
print(tax.quantize(cent, rounding=ROUND_HALF_UP))
