class Rental:
    def __init__(self, member, start, end):
        self.member = member
        self.start = start
        self.end = end

    @property
    def minutes(self):
        return self.end - self.start

    @property
    def price(self):
        return min(self.minutes * 15, 900)

    @property
    def is_long(self):
        return self.minutes > 60


rental = Rental("Mira", 480, 500)
print(rental.minutes, rental.price, rental.is_long)
rental.end = 600
print(rental.minutes, rental.price, rental.is_long)
