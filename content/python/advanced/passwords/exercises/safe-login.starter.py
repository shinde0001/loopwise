import hashlib
import hmac
import secrets

# Ana's account, made at sign-up. Store a salt and a slow hash instead.
stored = hashlib.sha256("summer24".encode()).hexdigest()


def check(password):
    return hashlib.sha256(password.encode()).hexdigest() == stored


while True:
    attempt = input()
    if attempt == "end":
        break
    print("welcome" if check(attempt) else "wrong password")
