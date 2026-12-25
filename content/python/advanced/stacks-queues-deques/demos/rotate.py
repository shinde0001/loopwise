from collections import deque

turn = deque(["Park", "Zoo", "Harbour"])
for minute in range(5):
    print(minute, turn[0])
    turn.rotate(-1)
