# file: main.py
import trips

print(trips.describe("40"))
# file: trips.py
from prices import price_for


def read_minutes(text):
    return int(text.strip())


def describe(text):
    return f"{read_minutes(text)} minutes: {price_for(text)} cents"
# file: prices.py
from trips import read_minutes


def price_for(text):
    return 100 + 15 * max(0, read_minutes(text) - 30)
