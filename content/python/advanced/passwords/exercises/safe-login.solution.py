import hashlib
import hmac
import secrets

# Ana's account, made at sign-up.
salt = secrets.token_bytes(16)
stored = hashlib.scrypt("summer24".encode(), salt=salt, n=2**14, r=8, p=1)


def check(password):
    attempt = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return hmac.compare_digest(attempt, stored)


while True:
    attempt = input()
    if attempt == "end":
        break
    print("welcome" if check(attempt) else "wrong password")
