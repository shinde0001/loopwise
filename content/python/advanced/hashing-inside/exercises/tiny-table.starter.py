slots = [None] * 8

for part in input().split():
    key = int(part)
    # Put the key into its slot, or into the next free one.

wanted = int(input())
for i in range(8):
    print(f"{i}: {slots[i]}")
