n = int(input())
total = 0
bad = 0

for i in range(n):
    line = input()
    parts = line.split(";")
    if len(parts) == 3 and parts[1].isdigit():
        total = total + int(parts[1])
    else:
        bad = bad + 1

print("Minutes:", total)
print("Bad lines:", bad)
