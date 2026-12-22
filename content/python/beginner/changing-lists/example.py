bikes = [12, 7, 31]

bikes.append(4)
bikes.append(18)
print(f"Two came in: {bikes}")

bikes.remove(7)
print(f"Bike 7 is ready: {bikes}")

bikes[0] = 21
print(f"12 was a typing mistake: {bikes}")

next_bike = bikes.pop(0)
print(f"Now repairing {next_bike}, waiting: {bikes}")
