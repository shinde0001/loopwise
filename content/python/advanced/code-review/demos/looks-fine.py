import hashlib
import hmac

KEY = b"station-key-2026"
free = {"Park": 3}


def tag_of(data):
    return hmac.new(KEY, data.encode(), hashlib.sha256).hexdigest()


def rent(token, station, text, log=[]):
    data, dot, tag = token.rpartition(".")
    if tag != tag_of(data):
        return "refused"
    count = int(text)
    free[station] -= count
    log.append(station)
    return f"{count} bike(s) from {station}, rental {len(log)} today"


token = "user=ana." + tag_of("user=ana")
print(rent(token, "Park", "1"))
print(rent(token, "Park", "1"))
print(rent("user=noor.00", "Park", "1"))
