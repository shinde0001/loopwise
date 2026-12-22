day = input()
is_member = input()
price = 250

if (day == "saturday" or day == "sunday") and is_member != "yes":
    price = price + 50

print(f"Price: {price} cents")
