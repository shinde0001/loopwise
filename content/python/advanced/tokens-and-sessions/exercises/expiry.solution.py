import hashlib
import hmac

KEY = b"station-key-2026"


def tag_of(data):
    return hmac.new(KEY, data.encode(), hashlib.sha256).hexdigest()


def make(user, now):
    data = f"user={user};until={now + 60}"
    return data + "." + tag_of(data)


def read(token, now):
    data, dot, tag = token.rpartition(".")
    if not dot or not hmac.compare_digest(tag, tag_of(data)):
        return "refused"
    fields = dict(part.split("=") for part in data.split(";"))
    if now >= int(fields["until"]):
        return "expired"
    return "hello " + fields["user"]


while True:
    parts = input().split()
    if parts[0] == "end":
        break
    if parts[0] == "make":
        print(make(parts[1], int(parts[2])))
    elif parts[0] == "use":
        print(read(parts[1], int(parts[2])))
