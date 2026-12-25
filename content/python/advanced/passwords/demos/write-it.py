import hashlib
import hmac
import secrets

ROUNDS = 100_000


def make_record(password):
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ROUNDS)
    return salt, digest


def check(password, record):
    salt, digest = record
    attempt = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ROUNDS)
    return hmac.compare_digest(attempt, digest)


record = make_record("blue-bike-42")
print("right password:", check("blue-bike-42", record))
print("wrong password:", check("blue-bike-43", record))
print("digest length:", len(record[1]))
