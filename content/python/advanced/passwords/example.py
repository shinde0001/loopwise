import hashlib
import hmac
import secrets


def make_record(password):
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return salt, digest


def check(password, record):
    salt, digest = record
    attempt = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return hmac.compare_digest(attempt, digest)


ana = make_record("summer24")
ben = make_record("summer24")
print("same record:", ana == ben)
print(check("summer24", ana))
print(check("Summer24", ana))
