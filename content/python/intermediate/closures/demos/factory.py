def make_price(per_minute):
    def price(minutes):
        return minutes * per_minute

    return price


member = make_price(10)
visitor = make_price(15)
print(member(20), visitor(20))
