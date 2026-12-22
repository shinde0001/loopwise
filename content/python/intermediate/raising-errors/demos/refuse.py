def price(minutes):
    if minutes < 1:
        raise ValueError(f"minutes must be at least 1, not {minutes}")
    return minutes * 5


print(price(20), "cents")
print(price(-20), "cents")
print("Good night")
