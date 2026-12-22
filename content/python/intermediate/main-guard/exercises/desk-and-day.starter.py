# file: main.py
import desk

# Read the number of trips, then the minutes of each trip.
# Print the sum of all prices, for example: Day: 425 cents
# file: desk.py
minutes = int(input())
if minutes <= 30:
    price = 100
else:
    price = 100 + 15 * (minutes - 30)
print(f"Please pay {price} cents.")
