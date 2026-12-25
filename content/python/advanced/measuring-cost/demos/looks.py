trips = [4012, 4013, 4020, 4021, 4035, 4036]

looks = 0
for number in trips:
    looks += 1
    if number == 4021:
        break

print("Looks:", looks)
