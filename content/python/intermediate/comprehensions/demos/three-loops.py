trips = [42, 118, 7, 65]

long_trips = []
for minutes in trips:
    if minutes > 60:
        long_trips.append(minutes)

prices = []
for minutes in trips:
    prices.append(minutes * 15)

short_prices = []
for minutes in trips:
    if minutes <= 60:
        short_prices.append(minutes * 15)

print(long_trips, prices, short_prices)
