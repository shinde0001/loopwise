age = 19
deposit = 4000
is_member = True
day = "sunday"

may_ride = age >= 18 and (deposit >= 5000 or is_member)
is_weekend = day == "saturday" or day == "sunday"

if may_ride and not is_weekend:
    print("Cargo bike, normal price")
elif may_ride:
    print("Cargo bike, weekend price")
else:
    print("No cargo bike today")
