rides = [8, 20, 14, 11]
smallest = min(rides)
biggest = max(rides)

scaled = []
for value in rides:
    scaled.append((value - smallest) / (biggest - smallest))
print(scaled)
