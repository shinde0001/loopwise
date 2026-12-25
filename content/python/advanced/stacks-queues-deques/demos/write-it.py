from collections import deque

calls = deque(["Mira", "Jo", "Ben"])
answered = []

while calls:
    name = calls.popleft()
    answered.append(name)
    print("Answering", name)

print("Last answered:", answered[-1])
