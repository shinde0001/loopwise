bikes = input().split()

seen = set()
repeat = None
for bike in bikes:
    if bike in seen:
        repeat = bike
        break
    seen.add(bike)

if repeat is None:
    print("No repeats")
else:
    print(f"First repeat: {repeat}")
