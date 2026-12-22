from collections import deque

last = deque(maxlen=3)

while True:
    line = input()
    if line == "end":
        break
    if not line.isdigit():
        continue
    count = int(line)
    if len(last) == 3 and count > 2 * sum(last) / len(last):
        print(f"{count}: warning (average {sum(last) / len(last):.1f})")
    else:
        print(count)
    last.append(count)
