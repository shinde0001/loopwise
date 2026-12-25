import hashlib
import secrets


def make_record(password):
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return f"scrypt${2**14}$8$1${salt.hex()}${digest.hex()}"


record = make_record("summer24")
parts = record.split("$")
print(parts[0], parts[1], parts[2], parts[3])
print("salt:", len(parts[4]), "hex digits")
print("hash:", len(parts[5]), "hex digits")
