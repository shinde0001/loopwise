# file: main.py
def rides(name):
    with open(name, encoding="utf-8") as f:
        for line in f:
            station, minutes = line.strip().split(";")
            yield station, int(minutes)


wanted = input()
print(sum(m for station, m in rides("trips.txt") if station == wanted))
# file: trips.txt
Park;40
Museum;8
Park;25
Harbour;12
