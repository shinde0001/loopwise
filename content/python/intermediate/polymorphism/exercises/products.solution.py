from abc import ABC, abstractmethod


class Product(ABC):
    def __init__(self, amount):
        self.amount = amount

    @abstractmethod
    def name(self):
        pass

    @abstractmethod
    def price(self):
        pass


class Ride(Product):
    def name(self):
        return "Ride"

    def price(self):
        return self.amount * 15


class DayTicket(Product):
    def name(self):
        return "Day ticket"

    def price(self):
        return self.amount * 900


class Lock(Product):
    def name(self):
        return "Lock"

    def price(self):
        return 200 + self.amount * 50


kinds = {"ride": Ride, "day": DayTicket, "lock": Lock}
count = int(input())
total = 0
for i in range(count):
    kind, amount = input().split()
    item = kinds[kind](int(amount))
    print(f"{item.name()} {item.price()}")
    total = total + item.price()
print(f"total {total}")
