count = int(input())
bikes = []
for number in range(count):
    action = input()
    bike = int(input())
    if action == "in":
        bikes.append(bike)
    elif bike in bikes:
        bikes.remove(bike)
    else:
        print(f"Bike {bike} was not here")
print(f"Still here: {bikes}")
