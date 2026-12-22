from abc import ABC, abstractmethod


class Product(ABC):
    @abstractmethod
    def price(self):
        pass


class Ride(Product):
    def __init__(self, minutes):
        self.minutes = minutes

    def price(self):
        return self.minutes * 15


class DayTicket(Product):
    def price(self):
        return 900


total = 0
for item in [Ride(20), DayTicket()]:
    total = total + item.price()
print(total)
