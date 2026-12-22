# file: main.py
import prices
import texts

for name, minutes in [("Museum", 20), ("Park", 45), ("Harbour", 130)]:
    cents = prices.price_for(minutes)
    print(texts.in_columns(name, cents))
# file: prices.py
FREE_MINUTES = 30
START = 100


def price_for(minutes):
    return START + 15 * max(0, minutes - FREE_MINUTES)
# file: texts.py
def in_columns(name, number):
    return f"{name:<10}{number:>6}"
