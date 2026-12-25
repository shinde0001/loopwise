starts = [i * 1440 // 60000 for i in range(60000)]

looks = 0
found = 0
for minute in starts:
    looks += 1
    if 615 <= minute <= 645:
        found += 1

print(found, "trips found after", looks, "looks")
