from collections import deque

waiting = deque()

while True:
    line = input()
    if line == "end":
        break
    # "in 12", "urgent 7" and "fix" change the queue.

print(list(waiting))
