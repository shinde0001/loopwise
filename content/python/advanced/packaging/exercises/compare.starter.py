def compare(a, b):
    if a < b:
        return "<"
    if a > b:
        return ">"
    return "="


while True:
    line = input()
    if line == "end":
        break
    a, b = line.split()
    print(a, compare(a, b), b)
