class Member:
    def __init__(self, name):
        self.name = name
        self.trips = 0
        self.minutes = 0

    def add_trip(self, minutes):
        self.trips = self.trips + 1
        self.minutes = self.minutes + minutes


members = {}
count = int(input())
for i in range(count):
    name, text = input().split(";")
    try:
        minutes = int(text)
    except ValueError:
        print(f"skipped: {name};{text}")
        continue
    if name not in members:
        members[name] = Member(name)
    members[name].add_trip(minutes)

for member in members.values():
    print(f"{member.name}: {member.trips} trips, {member.minutes} minutes")
