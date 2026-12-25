bikes = [12, 7, 30, 5]

for bike in bikes:
    print(bike, "goes to slot", hash(bike) % 8)
