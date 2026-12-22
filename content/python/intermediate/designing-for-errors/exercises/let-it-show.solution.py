def read_minutes(line):
    name, minutes = line.split(";")
    return int(minutes)


count = int(input())
total = 0
for _ in range(count):
    line = input()
    try:
        total = total + read_minutes(line)
    except ValueError:
        print("Bad line:", line)
print("Total:", total)
