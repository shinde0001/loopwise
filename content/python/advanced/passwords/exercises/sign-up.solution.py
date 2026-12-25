import hashlib
import hmac
import secrets

users = {}


def slow_hash(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)


def sign_up(name, password):
    if name in users:
        return "name taken"
    if len(password) < 8:
        return "too short"
    salt = secrets.token_bytes(16)
    users[name] = (salt, slow_hash(password, salt))
    return "created"


def log_in(name, password):
    if name not in users:
        return "wrong name or password"
    salt, digest = users[name]
    if hmac.compare_digest(slow_hash(password, salt), digest):
        return "welcome " + name
    return "wrong name or password"


while True:
    parts = input().split()
    if parts[0] == "end":
        break
    command, name, password = parts
    if command == "new":
        print(sign_up(name, password))
    elif command == "login":
        print(log_in(name, password))
