from bisect import bisect_left, bisect_right

starts = [int(part) for part in input().split()]

while True:
    line = input()
    if line == "end":
        break
    # Count the trips between the two minutes on the line.
    print(line)
