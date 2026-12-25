users = {}

while True:
    parts = input().split()
    if parts[0] == "end":
        break
    command, name, password = parts
    if command == "new":
        if name in users:
            print("name taken")
        else:
            users[name] = password
            print("created")
    elif command == "login":
        if name not in users:
            print("no such user")
        elif users[name] == password:
            print("welcome", name)
        else:
            print("wrong password")
