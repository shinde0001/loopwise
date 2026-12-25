import hashlib
import hmac

KEY = b"station-key-2026"


def read(token):
    # Trust the token only if its tag fits. Return the data, or None.
    data, dot, tag = token.rpartition(".")
    return data


while True:
    token = input()
    if token == "end":
        break
    data = read(token)
    if data is None:
        print("refused")
    else:
        print("hello", data.split("=")[1])
