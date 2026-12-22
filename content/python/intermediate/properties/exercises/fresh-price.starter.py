class Rental:
    def __init__(self, start, end):
        self.start = start
        self.end = end
        self.minutes = end - start
        self.price = self.minutes * 15


rental = Rental(int(input()), int(input()))
print(rental.minutes, rental.price)
rental.end = int(input())
print(rental.minutes, rental.price)
