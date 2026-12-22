class Ride:
    def __init__(self, minutes):
        self.minutes = minutes

    def price(self):
        return self.minutes * 15


class LockRental:
    def price(self):
        return 200


def total(items):
    result = 0
    for item in items:
        result = result + item.price()
    return result


print(total([Ride(10), LockRental()]))
