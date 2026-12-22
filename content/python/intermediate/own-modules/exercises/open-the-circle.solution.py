# file: main.py
import trips

print(trips.describe(input()))
# file: trips.py
from checks import read_minutes
from prices import price_for


def describe(line):
    bike, text = line.split(";")
    return f"Bike {bike}, {read_minutes(text)} minutes: {price_for(text)} cents"
# file: prices.py
from checks import read_minutes


def price_for(text):
    return 100 + 15 * max(0, read_minutes(text) - 30)
# file: checks.py
def read_minutes(text):
    try:
        return max(0, int(text))
    except ValueError:
        return 0
