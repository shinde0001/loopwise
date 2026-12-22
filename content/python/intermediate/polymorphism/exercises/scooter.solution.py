class City:
    def price(self, minutes):
        return minutes * 15


class Cargo:
    def price(self, minutes):
        return minutes * 40


class Scooter:
    def price(self, minutes):
        return 50 + minutes * 20


kinds = {"city": City(), "cargo": Cargo(), "scooter": Scooter()}
count = int(input())
total = 0
for i in range(count):
    kind, minutes = input().split()
    price = kinds[kind].price(int(minutes))
    print(price)
    total = total + price
print(f"total {total}")
