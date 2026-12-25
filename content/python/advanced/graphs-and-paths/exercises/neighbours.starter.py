from collections import defaultdict

roads = defaultdict(list)

n = int(input())
for _ in range(n):
    a, b, minutes = input().split()
    # Store the road in both directions.

wanted = input().strip()
print(wanted)
