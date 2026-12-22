n = int(input())
trips = []

for i in range(n):
    name, minutes, bike = input().split(";")
    trips.append({"name": name, "minutes": int(minutes), "bike": bike})

# Go through the trips here
