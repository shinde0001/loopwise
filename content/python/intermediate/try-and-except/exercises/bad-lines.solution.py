count = int(input())
total = 0
for _ in range(count):
    line = input()
    parts = line.split(";")
    try:
        total = total + int(parts[1])
    except (IndexError, ValueError):
        print("Skipped:", line)
print("Total:", total)
