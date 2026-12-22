count = int(input())
trips = []
for number in range(count):
    trips.append(int(input()))

backup = trips.copy()
trips.pop(0)
trips.append(0)
print("Backup:", backup)
print("Now:", trips)
