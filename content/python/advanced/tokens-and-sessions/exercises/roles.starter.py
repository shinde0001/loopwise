import hashlib
import hmac

KEY = b"station-key-2026"
ALLOWED = {
    "customer": {"GET"},
    "staff": {"GET", "DELETE"},
}


def read(token):
    data, dot, tag = token.rpartition(".")
    return dict(part.split("=") for part in data.split(";"))


while True:
    parts = input().split()
    if parts[0] == "end":
        break
    method, token, path = parts
    fields = read(token)
    if fields["role"] == "staff" or method == "GET":
        print("200 ok")
    else:
        print("403 not allowed")
