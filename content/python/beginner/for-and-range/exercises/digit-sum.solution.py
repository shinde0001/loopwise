code = input().strip()
digits = 0
total = 0

for sign in code:
    if sign.isdigit():
        digits += 1
        total += int(sign)

print(f"Digits: {digits}, sum: {total}")
