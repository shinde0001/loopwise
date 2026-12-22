code = "NO-42"
digits = 0

for sign in code:
    if sign.isdigit():
        digits += 1
        print(f"{sign} is a digit")

print(f"{digits} digits in {code}")
