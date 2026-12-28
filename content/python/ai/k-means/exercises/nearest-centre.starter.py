months, rides = [int(v) for v in input().split()]
count = int(input())
centres = []
for _ in range(count):
    centres.append([int(v) for v in input().split()])

# Find the centre with the smallest squared gap to the member.
