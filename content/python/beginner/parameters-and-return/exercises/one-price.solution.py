def trip_price(minutes):
    return 100 + minutes * 15


minutes = int(input())
print("Price:", trip_price(minutes))
