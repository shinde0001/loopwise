count = int(input())
total = 0
for i in range(count):
    kind, amount = input().split()
    amount = int(amount)
    if kind == "ride":
        line = f"Ride {amount * 15}"
        total = total + amount * 15
    elif kind == "day":
        line = f"Day ticket {amount * 900}"
        total = total + amount * 900
    print(line)
print(f"total {total}")
