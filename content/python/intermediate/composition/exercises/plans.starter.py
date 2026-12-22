class Member:
    def __init__(self, name):
        self.name = name

    def price(self, minutes):
        return minutes * 15


member = Member(input())
count = int(input())
total = 0
for i in range(count):
    word, value = input().split()
    if word == "ride":
        total = total + member.price(int(value))
print(f"{member.name} {total}")
