from collections import deque

keep = int(input())
last = deque(maxlen=keep)
while True:
    line = input()
    if line == "end":
        break
    last.append(line)
for line in last:
    print(line)
