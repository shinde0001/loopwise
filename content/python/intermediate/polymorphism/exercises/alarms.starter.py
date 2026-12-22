count = int(input())
for i in range(count):
    name, free, docks = input().split()
    free = int(free)
    docks = int(docks)
    if free == 0:
        print(f"{name}: empty")
