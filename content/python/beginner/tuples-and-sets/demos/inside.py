routes = {}
for route in [("Park", "Mill"), ("Park", "Mill"), ("Mill", "Park")]:
    routes[route] = routes.get(route, 0) + 1
start, end = route
start, end = end, start
print(start, end)
print(len(routes))
