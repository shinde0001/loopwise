ALLOWED = {
    "customer": {"see trips"},
    "staff": {"see trips", "move bikes"},
}


def may(role, action):
    return action in ALLOWED.get(role, set())


print(may("customer", "see trips"))
print(may("customer", "move bikes"))
print(may("staff", "move bikes"))
print(may("visitor", "see trips"))
