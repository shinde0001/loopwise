class Member:
    def price(self, minutes):
        return minutes * 15


class Saver(Member):
    def price(self, minutes):
        return super().price(max(0, minutes - 20))


class CappedSaver(Saver):
    def price(self, minutes):
        return min(super().price(minutes), 300)


kinds = {"member": Member, "saver": Saver, "capped": CappedSaver}
count = int(input())
total = 0
for i in range(count):
    kind, minutes = input().split(";")
    member = kinds[kind]()
    price = member.price(int(minutes))
    print(price)
    total = total + price
print(f"total {total}")
