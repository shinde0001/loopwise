def parse_version(text):
    parts = [int(part) for part in text.split(".")]
    return tuple(parts + [0] * (3 - len(parts)))


def fits(version, rule):
    # rule is for example ">=1.4,<2" or "~=1.4". Only ">=" works so far.
    v = parse_version(version)
    for part in rule.split(","):
        if part.startswith(">="):
            if not v >= parse_version(part[2:]):
                return False
    return True


rule = input()
while True:
    version = input()
    if version == "end":
        break
    print(version, "yes" if fits(version, rule) else "no")
