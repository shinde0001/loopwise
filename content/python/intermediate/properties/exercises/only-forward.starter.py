class Bike:
    def __init__(self, km):
        self.km = km


bike = Bike(int(input()))
count = int(input())
for i in range(count):
    text = input()
    bike.km = int(text)
print(f"end {bike.km} km")
