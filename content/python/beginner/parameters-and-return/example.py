def trip_price(minutes):
    """Return the price of one trip in cents."""
    if minutes <= 5:
        return 0
    return 100 + minutes * 15


def print_slip(customer, minutes):
    """Print one line for one customer."""
    price = trip_price(minutes)
    print(f"{customer}: {minutes} minutes, {price} cents")


print_slip("Robin", 20)
print_slip("Kim", 4)
total = trip_price(20) + trip_price(4)
print("Total:", total, "cents")
