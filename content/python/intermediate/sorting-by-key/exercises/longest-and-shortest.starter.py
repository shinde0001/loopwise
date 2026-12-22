n = int(input())
trips = [input().split(";") for _ in range(n)]

# Each trip is a list of two texts: name and minutes.
print(f"Longest: {trips[0][0]}, {trips[0][1]} minutes")
