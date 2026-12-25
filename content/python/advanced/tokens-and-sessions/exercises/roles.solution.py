import hashlib
import hmac

KEY = b"station-key-2026"
ALLOWED = {
    "customer": {"GET"},
    "staff": {"GET", "DELETE"},
}


def read(token):
    data, dot, tag = token.rpartition(".")
    good = hmac.new(KEY, data.encode(), hashlib.sha256).hexdigest()
    if not dot or not hmac.compare_digest(tag, good):
        return None
    return dict(part.split("=") for part in data.split(";"))


def answer(method, token):
    fields = read(token)
    if fields is None:
        return "401 who are you?"
    if method not in ALLOWED.get(fields["role"], set()):
        return "403 not allowed"
    return "200 ok"


while True:
    parts = input().split()
    if parts[0] == "end":
        break
    method, token, path = parts
    print(answer(method, token))
