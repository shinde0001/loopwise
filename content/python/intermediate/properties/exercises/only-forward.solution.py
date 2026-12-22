class Bike:
    def __init__(self, km):
        self._km = km

    @property
    def km(self):
        return self._km

    @km.setter
    def km(self, value):
        if value < self._km:
            raise ValueError("lower than before")
        self._km = value


bike = Bike(int(input()))
count = int(input())
for i in range(count):
    text = input()
    try:
        value = int(text)
    except ValueError:
        print(f"not a number: {text}")
        continue
    try:
        bike.km = value
    except ValueError:
        print(f"refused: {value}")
print(f"end {bike.km} km")
