# file: main.py
import prices

minutes = int(input())
print(f"{minutes} minutes: {prices.price_for(minutes)} cents")
# file: prices.py
FREE_MINUTES = 30
HIGHEST_PRICE = 1200


def price_for(minutes):
    price = 100 + 15 * max(0, minutes - FREE_MINUTES)
    return min(price, HIGHEST_PRICE)
