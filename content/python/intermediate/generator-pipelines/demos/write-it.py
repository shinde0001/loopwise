# file: main.py
def lines_of(name):
    with open(name, encoding="utf-8") as f:
        for line in f:
            yield line.strip()


def filled(lines):
    for line in lines:
        if line:
            yield line


rows = filled(lines_of("trips.txt"))
parts = (row.split(";") for row in rows)
print(sum(int(minutes) for station, minutes in parts if station == "Park"))
# file: trips.txt
Park;40

Museum;8
Park;25
