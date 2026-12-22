# file: main.py
def all_lines(names):
    for name in names:
        with open(name, encoding="utf-8") as f:
            for line in f:
                yield line.strip()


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
