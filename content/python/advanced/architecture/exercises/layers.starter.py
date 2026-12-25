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
    # Check the rule here: a module may import only from its own layer or one further in.
print("problems:", problems)
