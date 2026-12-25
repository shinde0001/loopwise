import hashlib
import hmac

KEY = b"station-key-2026"


def read(token):
    data, dot, tag = token.rpartition(".")
    good = hmac.new(KEY, data.encode(), hashlib.sha256).hexdigest()
    if dot and hmac.compare_digest(tag, good):
        return data
    return None


while True:
    token = input()
    if token == "end":
        break
    data = read(token)
    if data is None:
        print("refused")
    else:
        print("hello", data.split("=")[1])
