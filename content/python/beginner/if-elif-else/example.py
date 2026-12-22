minutes = 45
print(f"The trip took {minutes} minutes.")

if minutes <= 30:
    kind = "short"
    price = 150
elif minutes <= 60:
    kind = "medium"
    price = 250
else:
    kind = "long"
    price = 400

print(f"A {kind} trip costs {price} cents.")
