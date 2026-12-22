class Bike:
    def __init__(self, number):
        self.number = number
        self.km = 0


class Rider:
    def __init__(self, name):
        self.name = name
        self.bike = None


bikes = {}
riders = {}
count = int(input())
for i in range(count):
    word, name, number = input().split()
