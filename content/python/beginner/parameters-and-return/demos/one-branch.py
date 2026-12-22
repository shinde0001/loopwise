def trip_price(minutes):
    if minutes > 5:
        return 100 + minutes * 15


print(trip_price(20))
print(trip_price(4))
