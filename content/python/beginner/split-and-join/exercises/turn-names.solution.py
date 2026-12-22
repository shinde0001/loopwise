line = input()

people = line.split("; ")
turned = []

for person in people:
    parts = person.split(", ")
    turned.append(parts[1] + " " + parts[0])

print(" and ".join(turned))
