class Shelf:
    helmets = []

    def __init__(self, places):
        self.places = places

    def put(self, size):
        self.helmets.append(size)

    def take(self, size):
        self.helmets.remove(size)


shelves = {"Harbour": Shelf(2), "Park": Shelf(3)}
count = int(input())
for i in range(count):
    name, word, size = input().split()
    if word == "put":
        shelves[name].put(size)
    else:
        shelves[name].take(size)

for name, shelf in shelves.items():
    print(f"{name}: {' '.join(shelf.helmets)}")
