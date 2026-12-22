queue = ["Mira", "Jo", "Ben", "Ana", "Kim"]

waiting = iter(queue)
for name in waiting:
    print("serving", name)
    if name == "Jo":
        break

print("next in line:", next(waiting, "nobody"))
print("still waiting:", list(waiting))
