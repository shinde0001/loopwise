def read_minutes(line):
    name, minutes = line.split(";")
    return int(minute)


count = int(input())
total = 0
for _ in range(count):
    line = input()
    try:
        total = total + read_minutes(line)
    except Exception:
        print("Bad line:", line)
print("Total:", total)
