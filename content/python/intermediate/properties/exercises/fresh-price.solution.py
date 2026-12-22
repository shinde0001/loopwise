class Rental:
    def __init__(self, start, end):
        self.start = start
        self.end = end

    @property
    def minutes(self):
        return self.end - self.start

    @property
    def price(self):
        return self.minutes * 15


rental = Rental(int(input()), int(input()))
print(rental.minutes, rental.price)
rental.end = int(input())
print(rental.minutes, rental.price)
