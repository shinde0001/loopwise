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
    word, name, text = input().split()
    number = int(text)
    if name not in riders:
        riders[name] = Rider(name)
    rider = riders[name]
    if word == "take":
        if number not in bikes:
            bikes[number] = Bike(number)
        rider.bike = bikes[number]
    elif rider.bike is None:
        print(f"{name} has no bike")
    else:
        rider.bike.km = rider.bike.km + number

for number in sorted(bikes):
    print(f"{number}: {bikes[number].km} km")
