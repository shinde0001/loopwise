repairs = []
for bike in [12, 7, 31, 40]:
    repairs.append(bike)

print("Fixing", repairs.pop())
repairs.append(55)
print("Fixing", repairs.pop())
print("Fixing", repairs.pop())
print("Waiting:", repairs)
