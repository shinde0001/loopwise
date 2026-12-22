from abc import ABC, abstractmethod


class Product(ABC):
    @abstractmethod
    def price(self):
        pass


class Voucher(Product):
    def cost(self):
        return 0


print("Start")
voucher = Voucher()
