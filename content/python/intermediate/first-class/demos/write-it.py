class Member:
    def __init__(self, name):
        self.name = name
        self.minutes = 0

    def add_trip(self, minutes):
        self.minutes = self.minutes + minutes

    def describe(self):
        return f"{self.name}: {self.minutes} minutes"


jo = Member("Jo")
mira = Member("Mira")
jo.add_trip(12)
jo.add_trip(30)
print(jo.describe())
print(mira.describe())
