from collections import deque

waiting = deque(["Mira", "Jo", "Ben"])
waiting.append("Ana")

while waiting:
    name = waiting.popleft()
    print(name, "gets a bike,", len(waiting), "still waiting")
