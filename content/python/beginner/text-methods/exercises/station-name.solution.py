line = input()

place = line.find(" (")
if place == -1:
    name = line
else:
    name = line[:place]

print("Station: " + name)
