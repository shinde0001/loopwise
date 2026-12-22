# file: main.py
minutes = int(input())

# An old copy of the rule. It is wrong by now.
price = minutes * 15
print(f"{minutes} minutes: {price} cents")
# file: prices.py
FREE_MINUTES = 30
HIGHEST_PRICE = 1200


def price_for(minutes):
    price = 100 + 15 * max(0, minutes - FREE_MINUTES)
    return min(price, HIGHEST_PRICE)
