def read_minutes(line):
    name, minutes = line.split(";")
    return int(minutes)


count = int(input())
total = 0
for number in range(1, count + 1):
    line = input()
    total = total + read_minutes(line)
print(f"Total: {total} minutes")
