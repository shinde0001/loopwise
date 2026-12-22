# file: main.py
def lines_of(name):
    with open(name, encoding="utf-8") as f:
        for line in f:
            yield line.strip()


def rides(lines):
    for line in lines:
        station, minutes = line.split(";")
        yield station, int(minutes)


name = input()
count = 0
total = 0
for station, minutes in rides(lines_of(name)):
    count += 1
    total += minutes
print(f"{count} rides, {total} minutes")
# file: clean.txt
Park;40
Museum;8
# file: dirty.txt
Park;40

Museum;broken
Harbour
Park;25

# file: empty.txt
