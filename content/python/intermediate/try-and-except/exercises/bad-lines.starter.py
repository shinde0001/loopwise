count = int(input())
total = 0
for _ in range(count):
    line = input()
    parts = line.split(";")
    total = total + int(parts[1])
print("Total:", total)
