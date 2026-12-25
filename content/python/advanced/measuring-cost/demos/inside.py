docks = [3, 8, 1, 5]
wanted = 5

looks = 0
for d in docks:
    looks += 1
    if d == wanted:
        break

print(looks)
