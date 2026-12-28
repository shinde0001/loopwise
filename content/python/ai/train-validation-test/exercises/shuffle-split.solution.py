import random

names = input().split()
order = list(range(len(names)))
random.Random(0).shuffle(order)

train = [names[i] for i in order[:6]]
validation = [names[i] for i in order[6:8]]
test = [names[i] for i in order[8:]]
print("Train:", " ".join(train))
print("Validation:", " ".join(validation))
print("Test:", " ".join(test))
