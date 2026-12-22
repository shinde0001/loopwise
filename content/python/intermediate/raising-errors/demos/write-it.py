def price(minutes):
    if minutes < 1:
        raise ValueError(f"minutes must be at least 1, not {minutes}")
    return minutes * 5


for minutes in [20, 0, 2000]:
    try:
        print(f"{minutes} minutes: {price(minutes)} cents")
    except ValueError as error:
        print("Refused:", error)
