# file: main.py
with open("trips.txt", encoding="utf-8") as f:
    for line in f:
        bike, station, minutes = line.strip().split(";")
        print(f"Bike {bike} from {station}: {minutes} minutes")
# file: trips.txt
7;Harbour;25
12;Park;40
9;Museum;8
