import hashlib
import secrets

SALT = secrets.token_bytes(16)


def make_record(password):
    return hashlib.scrypt(password.encode(), salt=SALT, n=2**14, r=8, p=1)


print(make_record("summer24") == make_record("summer24"))
