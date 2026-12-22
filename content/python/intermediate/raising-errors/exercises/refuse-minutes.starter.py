def price(minutes):
    return minutes * 5


try:
    print(price(int(input())), "cents")
except ValueError as error:
    print("Refused:", error)
