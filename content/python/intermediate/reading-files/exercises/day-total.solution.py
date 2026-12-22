# file: main.py
def add_minutes(f):
    total = 0
    for number, line in enumerate(f, start=1):
        line = line.strip()
        if line == "":
            continue
        try:
            bike, station, minutes = line.split(";")
            total += int(minutes)
        except ValueError:
            print(f"Line {number} skipped: {line}")
    return total


name = input()
try:
    with open(name, encoding="utf-8") as f:
        total = add_minutes(f)
except FileNotFoundError:
    print(f"There is no file {name}.")
else:
    print(f"{total} minutes")
# file: monday.txt
7;Harbour;25
12;Park;40
9;Museum;8
# file: tuesday.txt
12;Park;30
9;Harbour;ten

7;Museum
31;Harbour;20
# file: wednesday.txt
