def price(minutes):
    if minutes < 1:
        raise ValueError("too short")
    if minutes > 1440:
        raise ValueError("longer than a day")
    return minutes * 5


try:
    print(price(int(input())), "cents")
except ValueError as error:
    print("Refused:", error)
