import hashlib
import hmac
import secrets

NEW_ROUNDS = 100_000
records = {
    "ana": "pbkdf2$1000$9c1e4f2a7b3d5e60$06f193a0ce0d01d876433dca3cd245fafd1457e5b806ba5c365248cec7cbc892",
    "ben": "pbkdf2$1000$41d0a8c6e2f19b73$8e52f90153b2ba21d8b67d36a4d7d5b99e2ccf8e97bfe4f90e7ed036482cd3f2",
}


def make_record(password):
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, NEW_ROUNDS)
    return f"pbkdf2${NEW_ROUNDS}${salt.hex()}${digest.hex()}"


def check(password, record):
    kind, rounds, salt, digest = record.split("$")
    attempt = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), int(rounds))
    return hmac.compare_digest(attempt.hex(), digest)


while True:
    parts = input().split()
    if parts[0] == "end":
        break
    if parts[0] == "rounds":
        print(records[parts[1]].split("$")[1])
    elif parts[0] == "login":
        name, password = parts[1], parts[2]
        if name in records and check(password, records[name]):
            if int(records[name].split("$")[1]) < NEW_ROUNDS:
                records[name] = make_record(password)
                print("welcome, record updated")
            else:
                print("welcome")
        else:
            print("wrong name or password")
