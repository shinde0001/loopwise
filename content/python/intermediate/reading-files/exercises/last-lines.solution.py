# file: main.py
from collections import deque

n = int(input())

with open("log.txt", encoding="utf-8") as f:
    last = deque(f, maxlen=n)

for line in last:
    print(line.strip())
# file: log.txt
06:00 start
06:12 lock 7 opened
07:40 lock 12 stuck
08:05 lock 12 repaired
09:30 lock 9 opened
