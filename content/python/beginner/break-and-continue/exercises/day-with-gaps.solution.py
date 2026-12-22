trips = 0
total = 0

while True:
    minutes = int(input())
    if minutes == -1:
        break
    if minutes == 0:
        continue
    trips += 1
    total += minutes

print(f"Trips: {trips}, minutes: {total}")
