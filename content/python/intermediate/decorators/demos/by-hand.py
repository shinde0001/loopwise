def price(minutes):
    print("call price", minutes)
    return minutes * 15


def fee(days):
    print("call fee", days)
    return days * 500


print(price(20) + fee(1))
