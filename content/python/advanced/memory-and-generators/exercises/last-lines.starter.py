keep = int(input())
lines = []
while True:
    line = input()
    if line == "end":
        break
    lines.append(line)
for line in lines[-keep:]:
    print(line)
