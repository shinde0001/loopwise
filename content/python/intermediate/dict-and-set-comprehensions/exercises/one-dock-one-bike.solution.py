n = int(input())
pairs = [input().split(";") for _ in range(n)]
docks = {int(bike): int(dock) for bike, dock in pairs}

by_dock = {dock: bike for bike, dock in docks.items()}

if len(by_dock) == len(docks):
    for dock in sorted(by_dock):
        print(f"Dock {dock}: bike {by_dock[dock]}")
else:
    groups = {}
    for bike, dock in docks.items():
        if dock not in groups:
            groups[dock] = []
        groups[dock].append(str(bike))
    for dock in sorted(groups):
        if len(groups[dock]) > 1:
            print(f"Dock {dock}: bikes {', '.join(groups[dock])}")
