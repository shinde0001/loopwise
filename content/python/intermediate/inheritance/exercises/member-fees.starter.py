class Member:
    def price(self, minutes):
        return minutes * 15


count = int(input())
total = 0
for i in range(count):
    kind, minutes = input().split(";")
    member = Member()
    price = member.price(int(minutes))
    print(price)
    total = total + price
print(f"total {total}")
