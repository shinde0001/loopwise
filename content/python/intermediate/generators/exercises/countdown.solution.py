def free_docks(start):
    while start > 0:
        yield start
        start -= 1


start = int(input())
for n in free_docks(start):
    print(n, "free")
print("full")
