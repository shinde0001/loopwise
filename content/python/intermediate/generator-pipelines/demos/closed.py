# file: main.py
with open("trips.txt", encoding="utf-8") as f:
    names = (line.strip() for line in f)

for name in names:
    print(name)
# file: trips.txt
Park
Museum
