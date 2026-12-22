def make_price(per_minute):
    rides = 0

    def price(minutes):
        nonlocal rides
        rides += 1
        print(f"ride {rides} at {per_minute} cents per minute")
        return minutes * per_minute

    return price


member = make_price(10)
visitor = make_price(15)
print(member(20))
print(visitor(20))
print(member(5))
