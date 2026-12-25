def parse_version(text):
    return tuple(int(part) for part in text.split("."))


def allowed(version, lowest, below):
    return parse_version(lowest) <= parse_version(version) < parse_version(below)


print("1.10.0" > "1.9.3")
print(parse_version("1.10.0") > parse_version("1.9.3"))
for version in ["1.3.9", "1.4.0", "1.10.2", "2.0.0"]:
    print(version, allowed(version, "1.4", "2"))
