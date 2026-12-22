class Card:
    def __init__(self, cents):
        self.cents = cents

    def pay(self, price):
        if price > self.cents:
            raise ValueError("not enough")
        self.cents = self.cents - price


card = Card(int(input()))
count = int(input())
for i in range(count):
    price = int(input())
    try:
        card.pay(price)
        print(f"paid {price}, {card.cents} left")
    except ValueError as error:
        print(error)
