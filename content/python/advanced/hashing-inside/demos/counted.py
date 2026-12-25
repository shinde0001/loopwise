compares = 0


class Card:
    def __init__(self, number):
        self.number = number

    def __eq__(self, other):
        global compares
        compares += 1
        return self.number == other.number

    def __hash__(self):
        return hash(self.number)


cards = [Card(n) for n in range(1000)]
card_set = set(cards)

compares = 0
print(Card(999) in cards, compares, "compares in the list")

compares = 0
print(Card(999) in card_set, compares, "compares in the set")
