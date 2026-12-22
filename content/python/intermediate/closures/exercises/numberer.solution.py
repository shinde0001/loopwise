def make_numberer(prefix):
    last = 0

    def number(name):
        nonlocal last
        last += 1
        return f"{prefix}{last} {name}"

    return number


repair = make_numberer("R")
lost = make_numberer("L")

for _ in range(int(input())):
    kind, name = input().split()
    if kind == "repair":
        print(repair(name))
    else:
        print(lost(name))
