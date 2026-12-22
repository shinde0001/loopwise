def free_docks(start):
    # Hand out start, then start - 1, and so on down to 1.
    return start


start = int(input())
for n in free_docks(start):
    print(n, "free")
print("full")
