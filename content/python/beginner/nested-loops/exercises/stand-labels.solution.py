rows = int(input())
places = int(input())

for row in range(1, rows + 1):
    for place in range(1, places + 1):
        print(f"{row}-{place}", end=" ")
    print()
