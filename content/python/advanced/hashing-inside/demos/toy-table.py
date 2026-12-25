slots = [None] * 8


def put(key):
    slot = key % 8
    while slots[slot] is not None:
        slot = (slot + 1) % 8
    slots[slot] = key


def looks_for(key):
    slot = key % 8
    looks = 1
    while slots[slot] is not None and slots[slot] != key:
        slot = (slot + 1) % 8
        looks += 1
    return looks


for bike in [12, 7, 20, 5]:
    put(bike)

print(slots)
print("12:", looks_for(12), "looks")
print("20:", looks_for(20), "looks")
print("28:", looks_for(28), "looks")
