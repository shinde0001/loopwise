def read_minutes(line):
    name, minutes = line.split(";")
    number = int(minutes)
    if number < 1:
        raise ValueError(f"at least 1 minute, not {number}")
    return number


count = int(input())
total = 0
skipped = 0
for number in range(1, count + 1):
    line = input()
    try:
        total = total + read_minutes(line)
    except ValueError:
        print(f"Line {number} skipped: {line}")
        skipped = skipped + 1
print(f"Total: {total} minutes")
print(f"{skipped} of {count} lines skipped")
