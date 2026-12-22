class City:
    def price(self):
        return 150


class Scooter:
    def price(self):
        return 200


total = 0
for item in [City(), Scooter()]:
    total = total + item.price()
print(total)
