class Bike:
    def __init__(self, number):
        self.number = number

    def describe(self):
        return f"Bike {self.number}"


class CargoBike(Bike):
    def __init__(self, number, load):
        super().__init__(number)
        self.load = load

    def describe(self):
        return super().describe() + f", carries {self.load} kg"


print(Bike(7).describe())
print(CargoBike(30, 100).describe())
