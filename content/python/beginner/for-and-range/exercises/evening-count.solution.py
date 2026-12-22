trips = int(input())
total = 0
long_trips = 0

for trip in range(trips):
    minutes = int(input())
    total += minutes
    if minutes > 30:
        long_trips += 1

print(f"Total: {total}")
print(f"Over 30: {long_trips}")
