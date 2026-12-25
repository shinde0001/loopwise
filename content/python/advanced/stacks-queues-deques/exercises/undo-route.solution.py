route = []

while True:
    line = input().strip()
    if line == "end":
        break
    if line.startswith("add "):
        route.append(line[4:].strip())
    elif line == "undo":
        if route:
            print(f"Undo {route.pop()}")
        else:
            print("Nothing to undo")

if route:
    print(f"Route: {', '.join(route)}")
else:
    print("Route: empty")
