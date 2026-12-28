import sys

count = int(input())
points = []
for line in sys.stdin.read().split("\n"):
    if line.strip():
        label, months, rides = line.split()
        points.append((int(label), int(months), int(rides)))

# For every group from 0 to count - 1, print its new centre.
