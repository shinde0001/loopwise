trips = [42, 118, 7, 65]

long_trips = [minutes for minutes in trips if minutes > 60]
long_prices = [minutes * 15 for minutes in trips if minutes > 60]

print(long_trips)
print(long_prices)
