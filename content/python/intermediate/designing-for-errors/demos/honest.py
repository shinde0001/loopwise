def read_trip(line):
    name, minutes = line.split(";")
    return int(minuts)


total = 0
for line in ["Mira;42", "Jo;8", "Ana;30"]:
    try:
        total = total + read_trip(line)
    except ValueError:
        print("Bad line:", line)
print("Total:", total)
