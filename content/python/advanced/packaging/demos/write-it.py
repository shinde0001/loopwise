def parse_version(text):
    return tuple(int(part) for part in text.split("."))


def next_version(version, change):
    major, minor, patch = parse_version(version)
    if change == "fix":
        return f"{major}.{minor}.{patch + 1}"
    if change == "feature":
        return f"{major}.{minor + 1}.0"
    return f"{major + 1}.0.0"


for change in ["fix", "feature", "breaking"]:
    print(change, "->", next_version("1.4.2", change))
