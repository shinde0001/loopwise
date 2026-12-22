lines = ["Mira;42;7", "Jo;8;12", "Ben;x;3", "Ana Ruiz;65;7"]
total = 0

for line in lines:
    parts = line.split(";")
    if len(parts) == 3 and parts[1].isdigit():
        minutes = int(parts[1])
        total = total + minutes
        print(f"{parts[0]}: {minutes} minutes")
    else:
        print("Cannot read:", line)

print("Total:", total)
