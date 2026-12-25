def parse_version(text, size):
    parts = [int(part) for part in text.split(".")]
    return tuple(parts + [0] * (size - len(parts)))


def compare(a, b):
    size = max(a.count("."), b.count(".")) + 1
    left, right = parse_version(a, size), parse_version(b, size)
    if left < right:
        return "<"
    if left > right:
        return ">"
    return "="


while True:
    line = input()
    if line == "end":
        break
    a, b = line.split()
    print(a, compare(a, b), b)
