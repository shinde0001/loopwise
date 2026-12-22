# file: main.py
print("main begins")
import prices
import prices
print("main goes on")
print(prices.price_for(40))
# file: prices.py
print("prices is loading")


def price_for(minutes):
    return 100 + 15 * max(0, minutes - 30)
