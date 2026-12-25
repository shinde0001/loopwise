users = {"ana": "summer24", "ben": "summer24", "cleo": "Tr4m-violet-88"}


def log_in(name, password):
    return users.get(name) == password


print(log_in("ana", "summer24"))
print(log_in("ana", "winter24"))
for name in users:
    print(name, users[name])
