class Member:
    def __init__(self, name):
        self.name = name


members = {}
count = int(input())
for i in range(count):
    name, minutes = input().split(";")
    members[name] = Member(name)

for member in members.values():
    print(member.name)
