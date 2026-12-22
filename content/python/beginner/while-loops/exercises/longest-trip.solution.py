trips = 0
longest = 0
answer = input().strip()

while answer != "stop":
    minutes = int(answer)
    trips += 1
    if minutes > longest:
        longest = minutes
    answer = input().strip()

if trips == 0:
    print("No trips")
else:
    print(f"Trips: {trips}, longest: {longest}")
