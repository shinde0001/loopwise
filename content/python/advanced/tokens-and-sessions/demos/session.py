import secrets

sessions = {}


def log_in(name):
    token = secrets.token_urlsafe(32)
    sessions[token] = name
    return token


def who(token):
    return sessions.get(token)


token = log_in("ana")
print("token length:", len(token))
print(who(token))
print(who("guess-a-token"))
del sessions[token]
print(who(token))
