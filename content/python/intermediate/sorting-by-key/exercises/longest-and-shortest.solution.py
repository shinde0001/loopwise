n = int(input())
trips = [input().split(";") for _ in range(n)]

longest = max(trips, key=lambda trip: int(trip[1]))
shortest = min(trips, key=lambda trip: int(trip[1]))

print(f"Longest: {longest[0]}, {longest[1]} minutes")
print(f"Shortest: {shortest[0]}, {shortest[1]} minutes")
