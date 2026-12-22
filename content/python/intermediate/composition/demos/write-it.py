class Basket:
    def __init__(self, limit_kg):
        self.limit_kg = limit_kg
        self.load = []

    def add(self, kg):
        if self.total() + kg > self.limit_kg:
            return False
        self.load.append(kg)
        return True

    def total(self):
        return sum(self.load)


class Bike:
    def __init__(self, number, basket):
        self.number = number
        self.basket = basket


bike = Bike(7, Basket(10))
print(bike.basket.add(6))
print(bike.basket.add(6))
print(bike.basket.total())
