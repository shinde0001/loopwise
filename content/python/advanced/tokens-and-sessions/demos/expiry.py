import secrets

sessions = {}


def log_in(name, now):
    token = secrets.token_urlsafe(32)
    sessions[token] = (name, now + 60)
    return token


def who(token, now):
    if token not in sessions:
        return None
    name, until = sessions[token]
    if now >= until:
        del sessions[token]
        return None
    return name


token = log_in("ana", now=0)
print(who(token, now=30))
print(who(token, now=60))
print(who(token, now=30))
