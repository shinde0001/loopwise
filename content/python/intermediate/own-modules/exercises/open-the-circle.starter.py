# file: main.py
import trips

print(trips.describe(input()))
# file: trips.py
from prices import price_for


def read_minutes(text):
    try:
        return max(0, int(text))
    except ValueError:
        return 0


def describe(line):
    bike, text = line.split(";")
    return f"Bike {bike}, {read_minutes(text)} minutes: {price_for(text)} cents"
# file: prices.py
from trips import read_minutes


def price_for(text):
    return 100 + 15 * max(0, read_minutes(text) - 30)
