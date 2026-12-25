LAYER = {
    "fees": 0,
    "rentals": 1,
    "storage": 2,
    "sqlite3": 2,
    "web": 3,
    "http.server": 3,
    "main": 3,
}

problems = 0
while True:
    line = input()
    if line == "end":
        break
    module, word, other = line.split()
    if module not in LAYER or other not in LAYER:
        print(line + ": unknown module")
        problems += 1
    elif LAYER[other] > LAYER[module]:
        print(line + ": not allowed")
        problems += 1
print("problems:", problems)
