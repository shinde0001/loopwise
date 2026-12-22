length = int(input())
gap = int(input())

for position in range(0, length + 1, gap):
    print(f"Stand at {position} m")
