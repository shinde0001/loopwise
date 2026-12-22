def read_trip(line):
    name, minutes = line.split(";")
    return int(minutes)


def day_total(lines):
    total = 0
    for line in lines:
        total = total + read_trip(line)
    return total


for lines in [["Mira;42", "Jo;8"], ["Ana;30", "Ben;x"]]:
    try:
        print("Total:", day_total(lines))
    except ValueError:
        print("No total for this day")
