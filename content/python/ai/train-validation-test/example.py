import random

members = ["Ana", "Ben", "Cem", "Dia", "Eli", "Fay", "Gus", "Hal", "Ida", "Joe"]
left = [0, 0, 0, 0, 0, 0, 1, 1, 1, 0]

order = list(range(10))
random.Random(0).shuffle(order)

train = order[:6]
validation = order[6:8]
test = order[8:]

for name, part in [("train", train), ("validation", validation), ("test", test)]:
    print(name)
    for i in part:
        print("   ", members[i], left[i])
