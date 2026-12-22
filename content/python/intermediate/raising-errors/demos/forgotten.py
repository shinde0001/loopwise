def price(minutes):
    if minutes < 1:
        ValueError("minutes must be at least 1")
    return minutes * 5


print(price(-20), "cents")
