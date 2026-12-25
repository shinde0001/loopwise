from collections import deque

repairs = deque()
for bike in [12, 7, 31, 40]:
    repairs.append(bike)

print("Fixing", repairs.popleft())
repairs.append(55)
print("Fixing", repairs.popleft())
print("Fixing", repairs.popleft())
print("Waiting:", list(repairs))
