age = 16
deposit = 6000
is_adult = age >= 18
has_deposit = deposit >= 5000
if is_adult and has_deposit:
    print("Here is the key.")
elif is_adult or has_deposit:
    print("One thing is missing.")
else:
    print("Two things are missing.")
