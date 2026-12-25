from collections import deque

waiting = deque()

while True:
    words = input().split()
    if words == ["end"]:
        break
    if len(words) == 2 and words[0] == "in":
        waiting.append(words[1])
    elif len(words) == 2 and words[0] == "urgent":
        waiting.appendleft(words[1])
    elif words == ["fix"]:
        if waiting:
            print(f"Fixing {waiting.popleft()}")
        else:
            print("Nothing to fix")

if waiting:
    print(f"Waiting: {', '.join(waiting)}")
else:
    print("Waiting: none")
