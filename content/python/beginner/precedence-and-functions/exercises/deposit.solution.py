days = int(input())

refund = 5000 - days * 800
refund = min(refund, 5000)
refund = max(refund, 0)

print(f"Refund: {refund}")
