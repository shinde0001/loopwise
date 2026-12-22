from collections import deque

latest = deque(maxlen=3)
for bike in [7, 12, 31, 40, 5]:
    latest.append(bike)
    print(list(latest))
