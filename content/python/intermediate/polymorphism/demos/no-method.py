class City:
    def price(self):
        return 150


class Voucher:
    def cost(self):
        return 0


for item in [City(), Voucher()]:
    print(item.price())
