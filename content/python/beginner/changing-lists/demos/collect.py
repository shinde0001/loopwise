bikes = []
answer = input("Bike number, or done: ")
while answer != "done":
    bikes.append(int(answer))
    answer = input("Bike number, or done: ")
print(bikes)
