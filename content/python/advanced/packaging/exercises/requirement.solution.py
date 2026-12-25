def parse_version(text):
    parts = [int(part) for part in text.split(".")]
    return tuple(parts + [0] * (3 - len(parts)))


def compatible_top(text):
    parts = [int(part) for part in text.split(".")]
    top = parts[:-1]
    top[-1] += 1
    return parse_version(".".join(str(p) for p in top))


def fits_one(v, part):
    for sign in ["~=", ">=", "<=", "==", "!=", ">", "<"]:
        if part.startswith(sign):
            other = part[len(sign):]
            break
    if sign == "~=":
        return parse_version(other) <= v < compatible_top(other)
    w = parse_version(other)
    return {">=": v >= w, "<=": v <= w, "==": v == w, "!=": v != w, ">": v > w, "<": v < w}[sign]


def fits(version, rule):
    v = parse_version(version)
    return all(fits_one(v, part) for part in rule.split(","))


rule = input()
while True:
    version = input()
    if version == "end":
        break
    print(version, "yes" if fits(version, rule) else "no")
