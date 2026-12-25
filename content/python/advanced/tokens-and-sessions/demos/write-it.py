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


token = make("ana", now=30)
print(read(token, now=45))
print(read(token, now=90))
print(read(token.replace("until=90", "until=999"), now=95))
