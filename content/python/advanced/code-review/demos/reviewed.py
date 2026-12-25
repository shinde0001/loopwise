import hashlib
import hmac

KEY = b"station-key-2026"
free = {"Park": 3}


def tag_of(data):
    return hmac.new(KEY, data.encode(), hashlib.sha256).hexdigest()


def rent(token, station, text, log):
    data, dot, tag = token.rpartition(".")
    if not dot or not hmac.compare_digest(tag, tag_of(data)):
        return "refused"
    if station not in free:
        return "unknown station"
    try:
        count = int(text)
    except ValueError:
        return "not a number"
    if not 1 <= count <= free[station]:
        return "not possible"
    free[station] -= count
    log.append(station)
    return f"{count} bike(s) from {station}, rental {len(log)} today"


today = []
token = "user=ana." + tag_of("user=ana")
print(rent(token, "Park", "1", today))
print(rent(token, "Park", "-40", today))
print(rent(token, "Moon", "1", today))
print(rent("user=noor.00", "Park", "1", today))
print(free)
