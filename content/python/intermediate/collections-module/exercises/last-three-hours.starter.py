from collections import deque

last = deque(maxlen=3)

while True:
    line = input()
    if line == "end":
        break
    # Is it a number? Compare it with the counts before it.
    print(line, len(last))
