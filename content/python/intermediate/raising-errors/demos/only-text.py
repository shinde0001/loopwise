def price(minutes):
    if minutes < 1:
        raise "minutes must be at least 1"
    return minutes * 5


print(price(-20), "cents")
