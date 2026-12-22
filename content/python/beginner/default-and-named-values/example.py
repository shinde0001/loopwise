def trip_price(minutes, rate=15, unlock=100, helmet=False):
    """Return the price of one trip in cents."""
    price = unlock + minutes * rate
    if helmet:
        price += 50
    return price


print("Normal:", trip_price(40))
print("E-bike:", trip_price(40, 25))
print("Member:", trip_price(40, unlock=0))
print("With helmet:", trip_price(40, helmet=True))
print("E-bike, member:", trip_price(unlock=0, minutes=40, rate=25))
