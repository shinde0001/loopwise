total = 0

for minutes in range(0, 50, 10):
    if minutes == 0:
        continue
    if minutes == 30:
        break
    total += minutes

print(total)
