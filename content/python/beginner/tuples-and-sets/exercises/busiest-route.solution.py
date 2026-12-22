n = int(input())
routes = {}

for i in range(n):
    start, end = input().split(";")
    if start > end:
        start, end = end, start
    route = (start, end)
    routes[route] = routes.get(route, 0) + 1

best = ("", "")
most = 0
for route, number in routes.items():
    if number > most:
        most = number
        best = route

first, second = best
print(f"{first} and {second}: {most}")
