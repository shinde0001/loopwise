class Shelf:
    def __init__(self, places):
        self.places = places
        self.helmets = []

    def put(self, size):
        if len(self.helmets) >= self.places:
            raise ValueError("no room")
        self.helmets.append(size)

    def take(self, size):
        if size not in self.helmets:
            raise ValueError(f"no helmet {size}")
        self.helmets.remove(size)


shelves = {"Harbour": Shelf(2), "Park": Shelf(3)}
count = int(input())
for i in range(count):
    name, word, size = input().split()
    try:
        if word == "put":
            shelves[name].put(size)
        else:
            shelves[name].take(size)
    except ValueError as error:
        print(f"{name}: {error}")

for name, shelf in shelves.items():
    print(f"{name}: {' '.join(shelf.helmets)}")
