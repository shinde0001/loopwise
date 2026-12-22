# Works out the price of one trip, in cents.
START_FEE = 60
CENTS_PER_MINUTE = 3

minutes = 42
price = minutes * CENTS_PER_MINUTE

# Every rider pays the start fee, even for a very short trip.
price = price + START_FEE
print("Price: " + str(price) + " cents")
