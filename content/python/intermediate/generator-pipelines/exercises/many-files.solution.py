# file: main.py
def all_lines(names):
    for name in names:
        try:
            with open(name, encoding="utf-8") as f:
                yield from (line.strip() for line in f)
        except FileNotFoundError:
            print("missing:", name)


counts = {}
for station in all_lines(input().split()):
    counts[station] = counts.get(station, 0) + 1
for station in sorted(counts):
    print(station, counts[station])
# file: mon.txt
Park
Museum
Park
# file: tue.txt
Harbour
Park
