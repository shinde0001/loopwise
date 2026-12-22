class Repair:
    def __init__(self, bike, part, cents):
        self.bike = bike
        self.part = part


bike = int(input())
part = input()
text = input()
print(Repair(bike, part, text))
