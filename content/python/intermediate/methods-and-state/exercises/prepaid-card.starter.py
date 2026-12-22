class Card:
    def __init__(self, cents):
        self.cents = cents

    def pay(self, price):
        self.cents = self.cents - price


card = Card(int(input()))
count = int(input())
for i in range(count):
    price = int(input())
    card.pay(price)
    print(f"paid {price}, {card.cents} left")
