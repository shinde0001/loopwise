slots = [None] * 8

for part in input().split():
    key = int(part)
    slot = key % 8
    while slots[slot] is not None:
        slot = (slot + 1) % 8
    slots[slot] = key

wanted = int(input())
for i in range(8):
    if slots[i] is None:
        print(f"{i}: -")
    else:
        print(f"{i}: {slots[i]}")

slot = wanted % 8
looks = 0
found = False
while looks < 8:
    looks += 1
    if slots[slot] is None:
        break
    if slots[slot] == wanted:
        found = True
        break
    slot = (slot + 1) % 8

if found:
    print(f"Found {wanted} after {looks} looks")
else:
    print(f"Not found after {looks} looks")
