class Card:
    def __init__(self, cents):
        self.cents = cents

    def pay(self, price):
        self.cents = self.cents - price
        if self.cents < 0:
            raise ValueError("not enough money")


card = Card(100)
try:
    card.pay(300)
except ValueError as error:
    print(error)
print(card.cents)
