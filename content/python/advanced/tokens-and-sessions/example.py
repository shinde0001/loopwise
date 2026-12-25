import hashlib
import hmac

KEY = b"station-key-2026"


def sign(data):
    tag = hmac.new(KEY, data.encode(), hashlib.sha256).hexdigest()
    return data + "." + tag


def read(token):
    data, dot, tag = token.rpartition(".")
    good = hmac.new(KEY, data.encode(), hashlib.sha256).hexdigest()
    if dot and hmac.compare_digest(tag, good):
        return data
    return None


token = sign("user=ana")
print(read(token))
print(read(token.replace("ana", "noor")))
print(read("user=noor"))
