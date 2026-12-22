exact = 1.408
text = f"{exact:.2f}"
near = round(exact, 2)
cents = round(exact * 100)
print(text, near, cents)
