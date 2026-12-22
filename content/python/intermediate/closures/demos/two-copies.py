def member_price(minutes):
    if minutes > 60:
        return 600 + (minutes - 60) * 20
    return minutes * 10


def visitor_price(minutes):
    if minutes > 60:
        return 900 + (minutes - 60) * 20
    return minutes * 15


print(member_price(20), visitor_price(20))
