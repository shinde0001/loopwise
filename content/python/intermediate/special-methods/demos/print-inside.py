class Bike:
    def __init__(self, number):
        self.number = number

    def __str__(self):
        print(f"bike {self.number}")


print(Bike(7))
