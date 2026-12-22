# file: main.py
def rides(name):
    with open(name, encoding="utf-8") as f:
        for line in f:
            station, minutes = line.strip().split(";")
            yield station, int(minutes)


print(sum(minutes for station, minutes in rides("trips.txt")))
# file: trips.txt
Park;40
Museum;8
Park;25
