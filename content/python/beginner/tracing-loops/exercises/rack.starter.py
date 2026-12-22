length = int(input())
gap = int(input())

for position in range(gap, length, gap):
    print(f"Stand at {position} m")
