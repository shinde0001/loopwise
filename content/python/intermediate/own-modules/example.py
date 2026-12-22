# file: main.py
import prices
from stations import clean

trips = [("  harbour ", 25), ("MUSEUM  north", 70)]

for name, minutes in trips:
    print(clean(name), prices.price_for(minutes))

print("Free minutes:", prices.FREE_MINUTES)
# file: prices.py
# Prices of trips, in cents.

FREE_MINUTES = 30


def price_for(minutes):
    return 100 + 15 * max(0, minutes - FREE_MINUTES)
# file: stations.py
# Names of stations.


def clean(text):
    return " ".join(text.split()).title()
