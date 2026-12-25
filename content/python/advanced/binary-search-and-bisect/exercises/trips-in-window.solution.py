from bisect import bisect_left, bisect_right

starts = [int(part) for part in input().split()]

while True:
    line = input().strip()
    if line == "end":
        break
    parts = line.split()
    if len(parts) != 2 or not parts[0].isdigit() or not parts[1].isdigit():
        print("Bad window")
        continue
    first, last = int(parts[0]), int(parts[1])
    if first > last:
        first, last = last, first
    found = bisect_right(starts, last) - bisect_left(starts, first)
    print(f"{first}-{last}: {found} trips")
