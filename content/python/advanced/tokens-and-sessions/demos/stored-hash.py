import hashlib
import secrets

sessions = {}


def log_in(name):
    token = secrets.token_urlsafe(32)
    sessions[hashlib.sha256(token.encode()).hexdigest()] = name
    return token


def who(token):
    return sessions.get(hashlib.sha256(token.encode()).hexdigest())


token = log_in("ana")
print(who(token))
print(token in sessions)
