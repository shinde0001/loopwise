count = int(input())
seen = {}
for _ in range(count):
    months, rides, left = input().split()
    seen[(int(months), int(rides))] = int(left)

queries = int(input())
for _ in range(queries):
    months, rides = input().split()
    print(seen.get((int(months), int(rides)), 0))
