from collections import deque

waiting = deque()
done = []

for bike in [12, 7, 31]:
    waiting.append(bike)

done.append(waiting.popleft())
done.append(waiting.popleft())
print("Fixed:", done)
print("Still waiting:", list(waiting))

undone = done.pop()
waiting.appendleft(undone)
print("Undo, back to the front:", undone)
print("Still waiting:", list(waiting))
