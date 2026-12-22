count = int(input())
trips = []
for number in range(count):
    trips.append(int(input()))

best = 0
for i in range(1, len(trips)):
    if trips[i] > trips[best]:
        best = i
print(f"Longest: {trips[best]} minutes, trip {best + 1}")
