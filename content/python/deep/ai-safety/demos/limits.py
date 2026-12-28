# Requests as (member code, minute). At most 3 questions per member and minute.
requests = [("a1", 1)] * 5 + [("b2", 1), ("b2", 1), ("a1", 2), ("a1", 2)]
LIMIT = 3

seen = {}
for member, minute in requests:
    key = (member, minute)
    seen[key] = seen.get(key, 0) + 1
    print(member, minute, seen[key], "ok" if seen[key] <= LIMIT else "too many")
