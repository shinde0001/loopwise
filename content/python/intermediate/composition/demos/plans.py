class PerMinute:
    def price(self, minutes):
        return minutes * 15


class DayCap:
    def price(self, minutes):
        return min(minutes * 15, 500)


class Member:
    def __init__(self, name, plan):
        self.name = name
        self.plan = plan

    def price(self, minutes):
        return self.plan.price(minutes)


mira = Member("Mira", PerMinute())
print(mira.price(60))
mira.plan = DayCap()
print(mira.price(60))
