# file: main.py
def rides(name):
    found = []
    with open(name, encoding="utf-8") as f:
        for line in f:
            station, minutes = line.strip().split(";")
            found.append((station, int(minutes)))
    return found


wanted = input()
# Add up the minutes of the wanted station.
print(rides("trips.txt"))
# file: trips.txt
Park;40
Museum;8
Park;25
Harbour;12
