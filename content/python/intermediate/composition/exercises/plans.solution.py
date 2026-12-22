class PerMinute:
    def price(self, minutes):
        return minutes * 15


class DayCap:
    def price(self, minutes):
        return min(minutes * 15, 500)


class Flat:
    def price(self, minutes):
        return 200


class Member:
    def __init__(self, name, plan):
        self.name = name
        self.plan = plan

    def price(self, minutes):
        return self.plan.price(minutes)


plans = {"minute": PerMinute(), "cap": DayCap(), "flat": Flat()}
member = Member(input(), plans["minute"])
count = int(input())
total = 0
for i in range(count):
    word, value = input().split()
    if word == "plan":
        member.plan = plans[value]
    else:
        total = total + member.price(int(value))
print(f"{member.name} {total}")
