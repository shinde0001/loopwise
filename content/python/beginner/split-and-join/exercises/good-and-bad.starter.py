n = int(input())
total = 0
bad = 0

for i in range(n):
    line = input()
    parts = line.split(";")
    total = total + int(parts[1])

print("Minutes:", total)
print("Bad lines:", bad)
