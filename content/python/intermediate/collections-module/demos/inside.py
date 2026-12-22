names = ["Mira", "Jo", "Ben", "Ana"]

moves = 0
while names:
    first = names.pop(0)
    moves = moves + len(names)

print(moves)
