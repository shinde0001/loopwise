def parse(line):
    name, minutes = line.split(";")
    return name, int(minutes)


def longest(lines):
    best_name, best = "", 0
    for line in lines:
        name, minutes = parse(line)
        if minutes > best:
            best_name, best = name, minutes
    return best_name


print(longest(["Mira;9", "Jo;45", "Ben;12"]))
