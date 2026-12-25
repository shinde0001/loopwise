trips = list(range(1, 1000001))
wanted = 1000000

looks = 0
for number in trips:
    looks += 1
    if number == wanted:
        break

print("Found trip", wanted, "after", looks, "looks")
